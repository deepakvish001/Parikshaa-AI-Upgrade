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


n, m = ints(2, 0, 4 * 10**4)
need(2 <= n <= 2 * 10**4, "n")
out = [[] for _ in range(n + 1)]
left = [0] * (n + 1)
for i in range(m):
    u, v, g = ints(3, -10**9, 10**9)
    need(1 <= u <= n and 1 <= v <= n and u != v, "ports")
    out[u].append(v)
    left[v] += 1
ready = [p for p in range(1, n + 1) if not left[p]]
done = 0
while ready:
    a = ready.pop()
    done += 1
    for b in out[a]:
        left[b] -= 1
        if not left[b]:
            ready.append(b)
need(done == n, "no cycles")

need(AT == len(DATA), "extra lines at the end")
