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
n, m = ints(2, 1, 10**5)
need(m <= 20000, "m above 20000")
p = ints(n, 1, m)
a, b = ints(m, 1, 1000), ints(m, 1, 1000)
inv = [0] + [pow(w, P - 2, P) for w in range(1, 1001)]
odds = [[sum(x) * inv[w] % P for w in x] for x in (a, b)]
coin = [[1], [1]]
for i, c in enumerate(p):
    for s in (0, 1):
        coin[s].append(coin[s][i] * odds[(s + i) % 2][c - 1] % P)
link, j = [0, 0], 0
for i in range(1, n):
    while j and p[i] != p[j]:
        j = link[j]
    j += p[i] == p[j]
    link.append(j)
d, j = 1, n
while j:
    # money of the players from A minus those from B, for the last box A and B
    for last in (0, 1):
        s = (last + j + 1) % 2
        d += (1 if last else -1) * (1 if s == 0 else -1) * coin[s][j]
    j = link[j]
need(d % P, "the last box has no probability modulo the prime")

need(AT == len(DATA), "extra lines at the end")
