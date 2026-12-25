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


n, m = ints(2, 1, 5 * 10**4)
need(2 <= n <= 2 * 10**4, "n is out of range")
ints(n, 1, n)
ints(n, 1, 10**6)
seen = set()
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a tunnel joins a cave to itself")
    pair = (min(u, v), max(u, v))
    need(pair not in seen, "two tunnels join the same caves")
    seen.add(pair)

need(AT == len(DATA), "extra lines at the end")
