import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # 6 * inv6 leaves 1 mod MOD. MOD is prime, so by Fermat inv6 = 6^(MOD - 2) mod MOD = 166666668.
    inv6 = pow(6, MOD - 2, MOD)
    out = []
    for i in range(q):
        n = int(data[1 + i])
        # Reduce first: the 3 factors n, n + 1, 2n + 1 taken mod MOD, each below MOD.
        a = n % MOD
        b = (a + 1) % MOD
        c = (2 * a + 1) % MOD  # viz: reduce
        # Every product below is of 2 numbers below MOD, so it stays below about 10^18.
        s = a * b % MOD * c % MOD * inv6 % MOD  # viz: answer
        out.append(s)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
