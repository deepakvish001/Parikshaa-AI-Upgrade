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


n, m, q = ints(3, 1, 3 * 10**4)
need(2 <= n <= 2 * 10**4 and m >= n and q <= 2 * 10**4, "sizes out of range")
out = [[] for _ in range(n + 1)]
back = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v = ints(2, 1, n)
    out[u].append(v)
    back[v].append(u)
for g in (out, back):
    seen = {1}
    stack = [1]
    while stack:
        for y in g[stack.pop()]:
            if y not in seen:
                seen.add(y)
                stack.append(y)
    need(len(seen) == n, "every room must reach every other room")
for _ in range(q):
    t, p, r = ints(3, 0, 10**9)
    need(1 <= t <= n and p >= 1 and r < p, "bad question")

need(AT == len(DATA), "extra lines at the end")
