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
words = {"lost": 1, "match": 2, "exam": 1}
asked = pinned = 0
for _ in range(q):
    name, *a = line().split(" ")
    if name == "day":
        need(not a, "day stands alone")
        continue
    need(name in words or name == "announce", "a command")
    need(a and a[0] in ("1", "2"), "board 1 or 2")
    if name == "announce":
        need(len(a) == 1, "announce board")
        asked += 1
        continue
    pinned += 1
    need(len(a) == words[name] + 2, "the parts of a notice")
    need(all(w and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in w) for w in a[1:-1]), "a name")
    need(a[-1].isdigit() and str(int(a[-1])) == a[-1] and 1 <= int(a[-1]) <= 500, "a number from 1 to 500")
need(asked > 0, "nothing is asked")
need(pinned <= 100, "too many notices")

need(AT == len(DATA), "extra lines at the end")
