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


q = ints(1, 2, 2000)[0]
known = set()
asked = 0
for _ in range(q):
    parts = line().split(" ")
    need(len(parts) == 2, "a command and one word")
    name, word = parts
    if name == "count":
        need(word in ("OFF", "LOW", "MEDIUM", "HIGH"), "a speed")
    else:
        need(name in ("new", "next", "previous", "off", "speed"), "a command")
        need(1 <= len(word) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in word), "a room name")
        if name == "new":
            known.add(word)
        need(word in known, "a room without a fan")
    asked += name != "new"
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
