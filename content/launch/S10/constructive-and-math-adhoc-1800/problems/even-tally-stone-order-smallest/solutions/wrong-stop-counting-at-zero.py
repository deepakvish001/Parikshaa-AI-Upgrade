import sys


def stone_order(n, q):
    # Return the list of weights, or None.
    def possible(odd, even, parity, want):
        from_odd = (odd + parity) // 2
        low = from_odd + (0 if parity == 1 or odd > 0 else even)
        high = from_odd + (even if parity == 0 or odd > 0 else 0)
        return 0 <= want <= odd + even

    odd, even = (n + 1) // 2, n // 2
    if not possible(odd, even, 0, q):
        return None
    next_odd, next_even, parity, order = 1, 2, 0, []
    for _ in range(n):
        use_odd = odd > 0
        if use_odd and even > 0 and next_even < next_odd:
            flip = 0
        else:
            flip = 1 if use_odd else 0
        after = parity ^ flip
        if not possible(odd - flip, even - 1 + flip, after, q - (after == 0)):
            flip ^= 1
            after = parity ^ flip
        if flip:
            order.append(next_odd)
            next_odd += 2
            odd -= 1
        else:
            order.append(next_even)
            next_even += 2
            even -= 1
        parity = after
        q -= parity == 0  # viz: put
    return order


def main():
    n, q = map(int, sys.stdin.read().split())
    res = stone_order(n, q)
    if res is None:
        print(-1)
    else:
        print(*res)


main()
