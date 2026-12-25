import sys


def pair_sum_rows(a, k):
    # Return the number of paired blocks with at least k tickets.
    m = len(a) - 1
    t = [None] * (2 * m + 1)
    t[1::2] = [abs(a[i + 1] - a[i]) for i in range(m)]
    size = len(t)
    need = k - 1
    d = [0] * size
    center = right = total = 0
    for c in range(size):
        r = min(right - c, d[2 * center - c]) if c < right else 0
        while c - r - 1 >= 0 and c + r + 1 < size and t[c - r - 1] == t[c + r + 1]:
            r += 1
        d[c] = r
        if c + r > right:
            center, right = c, c + r
        total += (r - need) // 2 + 1 if r >= need else 0  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(pair_sum_rows(data[2:], data[1]))


main()
