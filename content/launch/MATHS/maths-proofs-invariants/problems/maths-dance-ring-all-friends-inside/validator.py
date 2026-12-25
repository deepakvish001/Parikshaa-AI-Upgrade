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


n, m = ints(2, 1, 7 * 10**4)
need(3 <= n <= 5 * 10**4, "n out of range")
need(n <= m <= 7 * 10**4, "m out of range")
seen = set()
degree = [0] * (n + 1)
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a person cannot be a friend of himself")
    key = (min(u, v), max(u, v))
    need(key not in seen, "a pair is given twice")
    seen.add(key)
    degree[u] += 1
    degree[v] += 1
need(min(degree[1:]) >= 2, "someone has fewer than 2 friends")

need(AT == len(DATA), "extra lines at the end")
