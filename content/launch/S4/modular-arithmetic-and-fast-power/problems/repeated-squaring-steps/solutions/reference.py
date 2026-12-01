import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        x, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        b = x % MOD                  # the side, reduced: always reduce x before any multiply
        e = pow(2, k, MOD - 1)       # viz: reduce
        # k rounds give b^(2^k). For b != 0, Fermat lets the power 2^k shrink mod M - 1.
        ans = 0 if b == 0 else pow(b, e, MOD)
        out.append(ans)              # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
