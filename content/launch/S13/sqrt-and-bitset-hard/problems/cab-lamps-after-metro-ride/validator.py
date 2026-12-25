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


n, q = ints(2, 1, 34000)
ints(n, 1, n)
if n > 1:
    up = [0, 0] + ints(n - 1, 1, n)
    state = [0] * (n + 1)
    state[1] = 2
    for x in range(2, n + 1):
        way = []
        while state[x] == 0:
            state[x] = 1
            way.append(x)
            x = up[x]
        need(state[x] == 2, "every station leads to station 1")
        for y in way:
            state[y] = 2
rides = 0
for _ in range(q):
    what, a, b = ints(3, 1, 34000)
    need(what <= 2, "an event is 1 or 2")
    need(max(a, b) <= n, "stations and types are at most n")
    rides += what == 2
need(rides > 0, "at least one ride")

need(AT == len(DATA), "extra lines at the end")
