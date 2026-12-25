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
N, k, q = ints(3, 1, 10**18)
need(N >= 2 and k <= 40 and q <= 10, "a size is out of range")
w = ints(k + 1, 0, 10**6)
need(w[0] >= 1, "w[0] must be at least 1")
ints(q, 1, N - 1)
inv, D = pow(w[0], P - 2, P), k + 2
W = sum(w) * inv % P
p = [1, -W] + [x * inv for x in w[1:]] + [0]
t = [(p[i - 1] - p[i]) % P for i in range(D, 0, -1)]
r = [1] + [0] * (D - 1)
for b in bin(N + k - 1)[2:]:
    z = [0] * (2 * D)
    for i, a in enumerate(r):
        for j, c in enumerate(r):
            z[i + j + int(b)] += a * c
    for e in range(2 * D - 1, D - 1, -1):
        a = z[e] % P
        for j in range(D):
            z[e - D + j] += a * t[j]
    r = [x % P for x in z[:D]]
need((r[k] + r[k + 1] * W) % P, "the divisor is 0 modulo the prime")

need(AT == len(DATA), "extra lines at the end")
