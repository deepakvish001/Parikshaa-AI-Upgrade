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


def reals(n, top):
    row = line().split()
    need(len(row) == n and all(abs(float(x)) <= top for x in row), "%d numbers from -%d to %d" % (n, top, top))


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    N, T, D, H, K = ints(5, 1, 300)
    need(T <= 60 and D <= 6 and H <= 80 and K <= 8, "the sizes are in their limits")
    total += N * T * D
    for _ in range(N):
        reals(T * D, 10)
    marked = 0
    for _ in range(N):
        marked += sum(1 for v in ints(T, -1, K - 1) if v >= 0)
    need(marked > 0, "at least one piece is marked")
    for _ in range(D + H + 1):
        reals(H, 10)
    for _ in range(H + 1):
        reals(K, 1000)
need(total <= 60000, "the sum of N*T*D is at most 60000")

need(AT == len(DATA), "extra lines at the end")
