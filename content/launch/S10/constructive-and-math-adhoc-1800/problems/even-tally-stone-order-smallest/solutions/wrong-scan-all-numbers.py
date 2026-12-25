import sys


def main():
    n, q = map(int, sys.stdin.read().split())

    def possible(odd, even, parity, want):
        from_odd = (odd + parity) // 2
        low = from_odd + (0 if parity == 1 or odd > 0 else even)
        high = from_odd + (even if parity == 0 or odd > 0 else 0)
        return low <= want <= high

    odd, even, parity, order = (n + 1) // 2, n // 2, 0, []
    if not possible(odd, even, 0, q):
        print(-1)
        return
    used = [False] * (n + 1)
    for _ in range(n):
        for x in range(1, n + 1):
            if not used[x]:
                flip = x % 2
                after = parity ^ flip
                if possible(odd - flip, even - 1 + flip, after, q - (after == 0)):
                    break
        used[x] = True
        order.append(x)
        odd -= x % 2
        even -= 1 - x % 2
        parity ^= x % 2
        q -= parity == 0
    print(*order)


main()
