import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


q = ints(1, 1, 2000)[0]
kinds = {}
asked = 0
def word(w):
    return 1 <= len(w) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in w)
def number(w, lo, hi):
    need(w.lstrip("-").isdigit() and str(int(w)) == w and lo <= int(w) <= hi, "a number out of range")
    return int(w)
for _ in range(q):
    name, who, *a = line().split(" ")
    if name in ("plain", "runs", "steps", "loop"):
        need(word(who), "a name")
        if name == "plain":
            need(1 <= len(a) <= 10, "notes")
            [number(x, 0, 127) for x in a]
        elif name == "runs":
            need(len(a) in (2, 4, 6, 8, 10), "pairs")
            [number(x, 0, 127) for x in a[::2]]
            [number(x, 1, 100) for x in a[1::2]]
        elif name == "steps":
            need(1 <= len(a) <= 10, "steps")
            now = 0
            for x in a:
                now += number(x, -127, 127)
                need(0 <= now <= 127, "a note")
        else:
            need(len(a) == 2 and kinds.get(a[0], "loop") != "loop", "a loop")
            number(a[1], 1, 5)
        kinds[who] = name
    else:
        need(who in ("1", "2"), "a player")
        if name == "load":
            need(len(a) == 1 and a[0] in kinds, "a known track")
        elif name == "play":
            need(len(a) == 1, "a count")
            number(a[0], 1, 50)
        else:
            need(name in ("left", "rewind") and not a, "a command")
        asked += name in ("play", "left")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
