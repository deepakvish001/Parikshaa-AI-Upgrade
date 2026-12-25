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


h, q = ints(2, 0)
need(h <= 20 and 1 <= q <= 60000, "h or q is out of range")


def good(s):
    need(1 <= len(s) <= 6 and s.isalpha() and s.islower(), "bad name")


towns = set()
waiting = {}
boarded = shows = 0
for _ in range(q):
    part = line().split()
    c = part[0]
    need(c in ("J", "U", "B", "M", "Q", "L", "T", "W"), "unknown command")
    need(len(part) == {"J": 3, "U": 3, "B": 3, "M": 3, "Q": 2, "L": 1, "T": 1, "W": 1}[c], "wrong number of words")
    if c in "JU":
        good(part[1])
        good(part[2])
        towns.add(part[1])
        waiting[part[1]] = waiting.get(part[1], 0) + 1
    elif c == "B":
        good(part[1])
        towns.add(part[1])
        k = int(part[2])
        need(1 <= k <= 10**9, "bad k")
        take = min(k, waiting.get(part[1], 0))
        waiting[part[1]] = waiting.get(part[1], 0) - take
        boarded += take
    elif c == "M":
        good(part[1])
        good(part[2])
        towns.update(part[1:])
        if part[1] != part[2]:
            waiting[part[2]] = waiting.get(part[2], 0) + waiting.pop(part[1], 0)
    elif c == "Q":
        good(part[1])
        towns.add(part[1])
    shows += c in ("B", "Q", "L", "T", "W")
need(len(towns) <= 100 and boarded <= 30000 and shows >= 1, "limits broken")

need(AT == len(DATA), "extra lines at the end")
