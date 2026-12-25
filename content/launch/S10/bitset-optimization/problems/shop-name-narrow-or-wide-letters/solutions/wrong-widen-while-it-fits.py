import sys


def best_width(g, a, b):
    total = sum(min(a[i], b[i]) for i in range(len(a)))
    for i in range(len(a)):
        if total + abs(a[i] - b[i]) <= g:
            total += abs(a[i] - b[i])
    return total
    base = 0
    reach = 1
    for i in range(len(a)):
        base += min(a[i], b[i])
        reach |= reach << abs(a[i] - b[i])  # viz: letter
    want = g - base
    if want <= 0:
        return base
    low = (reach & ((1 << (want + 1)) - 1)).bit_length() - 1
    above = reach >> want
    if above:
        high = want + (above & -above).bit_length() - 1
        if high - want < want - low:
            return base + high
    return base + low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, g = data[0], data[1]
    print(best_width(g, data[2:2 + 2 * n:2], data[3:3 + 2 * n:2]))


main()
