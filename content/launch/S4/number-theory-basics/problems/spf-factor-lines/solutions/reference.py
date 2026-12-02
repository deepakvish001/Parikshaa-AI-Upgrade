import sys


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    xs = [int(t) for t in data[1:1 + q]]
    m = max(xs)
    # spf[v] = the smallest prime factor of v. It starts as v itself, which is right for primes.
    spf = list(range(m + 1))
    p = 2
    while p * p <= m:
        if spf[p] == p:  # p is prime
            for j in range(p * p, m + 1, p):
                if spf[j] == j:  # only the first (smallest) prime to reach j writes
                    spf[j] = p
        p += 1
    out = []
    for x in xs:
        if x == 1:
            out.append("1")  # viz: one
            continue
        parts = []
        while x > 1:
            p = spf[x]
            e = 0
            while x % p == 0:
                x //= p
                e += 1
            parts.append(f"{p}^{e}")  # viz: factor
        out.append(" ".join(parts))
    sys.stdout.write("\n".join(out) + "\n")


main()
