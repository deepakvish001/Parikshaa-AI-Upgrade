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


P = 998244353
n = ints(1, 1, 2000)[0]
R = [ints(5, 0, 2000) for _ in range(n)]
for t, a, x, b, y in R:
    need(1 <= t <= 1000 and 1 <= x <= 1000 and 1 <= y <= 1000 and a <= n and b <= n, "a number is out of range")
into = [[] for _ in range(n + 1)]
for i, (t, a, x, b, y) in enumerate(R, 1):
    into[a].append(i)
    into[b].append(i)
seen, todo = {0}, [0]
while todo:
    for v in into[todo.pop()]:
        if v not in seen:
            seen.add(v)
            todo.append(v)
need(len(seen) == n + 1, "a station cannot reach the desk")
if n <= 60:
    M = []
    for i, (t, a, x, b, y) in enumerate(R):
        r = [0] * (n + 1)
        r[i + 1] = x + y
        r[a] -= x
        r[b] -= y
        M.append(r[1:])
    for c in range(n):
        q = next((q for q in range(c, n) if M[q][c] % P), None)
        need(q is not None, "the system is singular modulo the prime")
        M[c], M[q] = M[q], M[c]
        v = pow(M[c][c], P - 2, P)
        for r in range(c + 1, n):
            f = M[r][c] * v % P
            if f:
                M[r] = [(g - f * h) % P for g, h in zip(M[r], M[c])]

need(AT == len(DATA), "extra lines at the end")
