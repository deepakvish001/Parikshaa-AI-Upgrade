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


n, m = ints(2, 0, 30000)
need(1 <= n <= 20000 and m >= n - 1, "size out of range")
adj = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v, w, c = ints(4, 1, 10**6)
    need(u <= n and v <= n and u != v, "bad road")
    adj[u].append(v)
    adj[v].append(u)
seen, stack = {1}, [1]
while stack:
    for y in adj[stack.pop()]:
        if y not in seen:
            seen.add(y)
            stack.append(y)
need(len(seen) == n, "an area cannot be reached from area 1")

need(AT == len(DATA), "extra lines at the end")
