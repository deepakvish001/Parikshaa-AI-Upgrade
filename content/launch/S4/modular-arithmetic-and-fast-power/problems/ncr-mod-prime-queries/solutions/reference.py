import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    N = max(int(x) for x in data[1::2])   # the largest n asked; tables up to N are enough
    # fact[i] = i! mod MOD
    fact = [1] * (N + 1)
    invfact = [1] * (N + 1)
    for i in range(1, N + 1):
        fact[i] = fact[i - 1] * i % MOD   # viz: fact
    # invfact[i] = (i!)^(-1) mod MOD: 1 Fermat inverse at the top, then walk down
    invfact[N] = pow(fact[N], MOD - 2, MOD)   # viz: inv
    for i in range(N, 0, -1):
        invfact[i - 1] = invfact[i] * i % MOD   # (i-1)!^(-1) = i!^(-1) * i
    out = []
    for k in range(q):
        n, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        # C(n, r) = n! / (r! (n - r)!), with the mod after each multiplication
        ans = fact[n] * invfact[r] % MOD * invfact[n - r] % MOD   # viz: query
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
