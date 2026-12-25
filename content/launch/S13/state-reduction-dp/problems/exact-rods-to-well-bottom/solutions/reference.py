import sys


def cheapest_string(n, K, T, length, price):
    # length[i] and price[i] for i = 0..n-1. Return the smallest total price or -1.
    INF = 1 << 60
    short = min(length)
    D = max(length) - short
    T -= K * short  # from now on a rod counts only its metres above the shortest one
    if T < 0 or T > K * D:
        return -1
    one = [INF] * (D + 1)
    for a, p in zip(length, price):
        one[a - short] = min(one[a - short], p)
    back = one[::-1]
    R = D + 1  # best[j] is the price of `rods` rods with the total middle - R + j
    size = 2 * R + 1
    best = [INF] * size
    best[R] = 0
    rods = middle = 0
    digits = [int(c) for c in bin(K)[2:]]
    for at in range(len(digits)):
        # two halves with the places i and t - i
        shift = 2 * rods * T // K - 2 * middle + R
        turned, grown = best[::-1], []
        for t in range(shift, shift + size):
            i, j = max(0, t - 2 * R), t // 2 + 1
            grown.append(min(map(int.__add__, best[i:j], turned[2 * R - t + i:2 * R - t + j])))
        rods *= 2
        middle = rods * T // K
        if digits[at]:
            shift = (rods + 1) * T // K - middle
            best = [INF] * (D + 1) + grown + [INF] * (D + 1)
            # the rod is x metres long: it comes from the place u - x
            grown = [min(map(int.__add__, best[u + 1:u + D + 2], back)) for u in range(shift, shift + size)]
            rods += 1
            middle = rods * T // K
        best = grown  # viz: digit
    return best[R] if best[R] < INF else -1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, K, T = data[:3]
    print(cheapest_string(n, K, T, data[3::2], data[4::2]))


main()
