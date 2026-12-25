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
m, n = ints(2, 1, 1000)
w = ints(m, 1, 1000)
b = ints(m, 0, 1000)
need(sum(b) == n, "the beads do not add up to n")
t, z = sum(w), 0
inv = [0] + [pow(x, P - 2, P) for x in range(1, 1001)]
seen = {}
for x in w:
    if x not in seen:
        s = full = 0
        for a in range(n):
            s = (n * t + a * (t - x) * s) % P * inv[n - a] % P * inv[x] % P
            full += s
        need(full % P, "a waiting time is 0 modulo the prime")
        seen[x] = pow(full, P - 2, P)
    z += seen[x]
need(z % P, "the sum of the shares is 0 modulo the prime")

need(AT == len(DATA), "extra lines at the end")
