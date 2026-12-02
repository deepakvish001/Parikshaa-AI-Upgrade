import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    N = max(int(x) for x in data[1::2])
    fact = [1] * (N + 1)
    for i in range(1, N + 1):
        fact[i] = fact[i - 1] * i % MOD
    out = []
    for k in range(q):
        n, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        # Mistake: divides remainders; once n! passes MOD (n >= 13) the remainders do not divide
        out.append(fact[n] // (fact[r] * fact[n - r] % MOD) % MOD)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
