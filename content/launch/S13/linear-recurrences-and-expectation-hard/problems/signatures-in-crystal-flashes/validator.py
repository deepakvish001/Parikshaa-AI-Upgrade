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
c, k, r = ints(3, 1, 26)
need(r <= k <= 8, "r <= k <= 8 is needed")
ws = [line() for _ in range(k)]
need(all(ws) and len(set(ws)) == k, "empty or equal signatures")
need(sum(map(len, ws)) <= 10**5, "too many letters")
ok = set("abcdefghijklmnopqrstuvwxyz"[:c])
need(all(set(w) <= ok for w in ws), "a letter outside the colours")
O = [[0] * k for _ in ws]
for j, w in enumerate(ws):
    b, a = [0] * len(w), 0
    for i in range(1, len(w)):
        while a and w[a] != w[i]:
            a = b[a - 1]
        a += w[a] == w[i]
        b[i] = a
    for i, t in enumerate(ws):
        a = 0
        for ch in t:
            if a == len(w):
                a = b[a - 1]
            while a and w[a] != ch:
                a = b[a - 1]
            a += w[a] == ch
        while a:
            O[j][i] += pow(c, a, P)
            a = b[a - 1]
hold = [[i != j and ws[j] in ws[i] for j in range(k)] for i in range(k)]
for m in range(1, 1 << k):
    if bin(m).count("1") < k - r + 1:
        continue
    g = [i for i in range(k) if m >> i & 1]
    g = [i for i in g if not any(hold[i][j] for j in g)]
    M, n = [[O[j][i] % P for i in g] + [1] for j in g], len(g)
    for x in range(n):
        y = next((y for y in range(x, n) if M[y][x]), None)
        need(y is not None, "a system is singular modulo the prime")
        M[x], M[y] = M[y], M[x]
        v = pow(M[x][x], P - 2, P)
        M[x] = [e * v % P for e in M[x]]
        for y in range(n):
            if y != x and M[y][x]:
                f = M[y][x]
                M[y] = [(e - f * h) % P for e, h in zip(M[y], M[x])]
    need(sum(q[n] for q in M) % P, "a divisor is 0 modulo the prime")

need(AT == len(DATA), "extra lines at the end")
