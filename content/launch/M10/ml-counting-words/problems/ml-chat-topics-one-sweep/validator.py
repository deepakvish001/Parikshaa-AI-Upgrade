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


t = ints(1, 1, 40)[0]
work = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 6, "six numbers")
    n, D, V, K, S = map(int, row[:5])
    beta = float(row[5])
    need(n >= 1 and S >= 1 and 1 <= D <= 500 and 1 <= V <= 500 and 1 <= K <= 20 and 0.01 <= beta <= 10, "sizes in range")
    work += n * S
    need(work <= 20000, "the sum of n * S is at most 20000")
    alpha = [float(x) for x in line().split()]
    need(len(alpha) == K and all(0.01 <= x <= 10 for x in alpha), "K values of alpha")
    doc, word = ints(n, 0, D - 1), ints(n, 0, V - 1)
    z, pins = list(ints(n, 0, K - 1)), ints(n, 0, 1)
    C = [[0] * K for _ in range(D)]
    M = [[0] * K for _ in range(V)]
    T = [0] * K
    for d, w, k in zip(doc, word, z):
        C[d][k] += 1
        M[w][k] += 1
        T[k] += 1
    for _ in range(S):
        u = line().split()
        need(len(u) == n and all(0 <= float(x) < 1 and len(x.partition(".")[2]) <= 6 for x in u), "n numbers from 0 to below 1")
        for i in range(n):
            if pins[i]:
                continue
            c, m, k = C[doc[i]], M[word[i]], z[i]
            c[k] -= 1
            m[k] -= 1
            T[k] -= 1
            W = [(c[j] + alpha[j]) * (m[j] + beta) / (T[j] + V * beta) for j in range(K)]
            whole = sum(W)
            r, run, new = float(u[i]) * whole, 0.0, -1
            for j in range(K):
                run += W[j]
                need(j == K - 1 or abs(run - r) > 1e-10 * whole, "r is too near a border")
                if new < 0 and (run > r or j == K - 1):
                    new = j
            z[i] = new
            c[new] += 1
            m[new] += 1
            T[new] += 1

need(AT == len(DATA), "extra lines at the end")
