import sys

MOD = 1_000_000_007


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for c in range(t):
        n = int(data[1 + 2 * c])
        k = int(data[2 + 2 * c])
        # Every switch is off for exactly 1 of the n students: n choices per switch, n^k lists.
        # n can be up to 10^18, so reduce it below MOD before any multiplication.
        base = n % MOD  # viz: base
        e = k
        ans = 1
        while e > 0:
            if e & 1:
                ans = ans * base % MOD
            base = base * base % MOD
            e >>= 1  # viz: step
        out.append(str(ans))
    sys.stdout.write("\n".join(out) + "\n")


main()
