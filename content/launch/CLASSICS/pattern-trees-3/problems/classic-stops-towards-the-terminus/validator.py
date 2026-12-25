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


n, q = ints(2, 1, 5 * 10**4)
up = ints(n, 0, n)
need(up.count(0) == 1, "exactly one station must be the terminus")
state = [0] * (n + 1)
state[0] = 2
for s in range(1, n + 1):
    path = []
    at = s
    while state[at] == 0:
        state[at] = 1
        path.append(at)
        at = up[at - 1]
    need(state[at] == 2, "the next stations must reach the terminus")
    for x in path:
        state[x] = 2
for _ in range(q):
    v, k = ints(2, 0, 10**9)
    need(1 <= v <= n, "v must be a station")

need(AT == len(DATA), "extra lines at the end")
