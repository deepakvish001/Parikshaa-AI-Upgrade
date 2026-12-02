import sys

MOD = 1000000007


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for k in range(q):
        n, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        # C(n, r) = n (n - 1) ... (n - r + 1) / r!, built for this question alone
        num, den = 1, 1
        for i in range(r):
            num = num * (n - i) % MOD
            den = den * (i + 1) % MOD
        out.append(num * pow(den, MOD - 2, MOD) % MOD)
    print("\n".join(map(str, out)))


main()
