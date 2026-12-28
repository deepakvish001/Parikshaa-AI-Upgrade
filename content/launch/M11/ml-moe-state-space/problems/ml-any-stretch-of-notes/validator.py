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


t = ints(1, 1, 50)[0]
all_n = all_q = 0
for _ in range(t):
    K, m, n, q = ints(4, 1, 100000)
    need(K <= 20 and m <= 3 and q <= 12000, "K, m or q is too large")
    all_n += n
    all_q += q
    for _ in range(K):
        for _ in range(m):
            r = [float(x) for x in line().split()]
            need(len(r) == m and sum(abs(x) for x in r) <= 1 + 1e-9, "a matrix row of m numbers, absolute sum at most 1")
        r = [float(x) for x in line().split()]
        need(len(r) == m and all(abs(x) <= 5 for x in r), "a vector of m numbers from -5 to 5")
    ints(n, 0, K - 1)
    for _ in range(q):
        r = line().split()
        need(len(r) == m + 2, "left, right and m numbers")
        need(0 <= int(r[0]) <= int(r[1]) <= n, "0 <= left <= right <= n")
        need(all(abs(float(x)) <= 100 for x in r[2:]), "a start from -100 to 100")
need(all_n <= 100000 and all_q <= 12000, "the sums of n and q")

need(AT == len(DATA), "extra lines at the end")
