import sys
from math import isqrt


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(1, q + 1):
        n = int(data[i])
        # Sum of d(1..n) = number of pairs (k, m) with k * m <= n.
        # Count the pairs with k <= s and the pairs with m <= s (s = isqrt(n)),
        # then remove the s * s pairs where both are <= s, counted twice.
        s = isqrt(n)   # viz: root
        half = sum(map(n.__floordiv__, range(1, s + 1)))   # n // 1 + n // 2 + ... + n // s
        ans = 2 * half - s * s
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
