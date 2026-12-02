import sys
from math import gcd


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for tc in range(t):
        n, x, y = int(data[1 + 3 * tc]), int(data[2 + 3 * tc]), int(data[3 + 3 * tc])
        # 2 even tokens share the factor 2, so every even token needs an odd partner. The friends'
        # team must be 1 odd + 1 even, or the evens left over outnumber the odds. And gcd(x, y) = 1.
        if gcd(x, y) != 1 or (x + y) % 2 == 0:
            out.append("-1")  # viz: impossible
            continue
        a, b = min(x, y), max(x, y)
        used = [False] * (2 * n + 2)
        used[x] = used[y] = True
        out.append(f"{x} {y}")
        if a % 2 == 0:
            # The free blocks 1..a-1 and b+1..2n have odd length. Token 1 is coprime to everything,
            # so team it with b + 1; then every free block has even length.
            used[1] = used[b + 1] = True
            out.append(f"1 {b + 1}")  # viz: special
        prev = 0
        for v in range(1, 2 * n + 1):
            if used[v]:
                continue
            if prev == 0:
                prev = v
            else:
                # Every free block has even length, so prev and v are neighbours: v = prev + 1.
                out.append(f"{prev} {v}")  # viz: pair
                prev = 0
    sys.stdout.write("\n".join(out) + "\n")


main()
