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
n, s = ints(2, 0, 50000)
need(n >= 3 and s < n, "n or s out of range")
e = [(0, 0, 1), (0, 0, 0), (1, 0, 0), (0, 1, 0)]
inv = [0] + [pow(w, P - 2, P) for w in range(1, 101)]
for i in range(1, n):
    p, q, u, v = ints(4, 1, 100)
    t, w = p + q + u + v, inv[v]
    e.append(tuple((t * c - p * a - q * b - u * d) * w % P for a, b, c, d in zip(*e[-4:])))
(a, b, c), (d, f, g), (h, k, l) = e[n], e[n + 1], e[n + 2]
c -= 1
h -= 1
need((a * (f * l - g * k) - b * (d * l - g * h) + c * (d * k - f * h)) % P, "the equations have no single solution modulo the prime")

need(AT == len(DATA), "extra lines at the end")
