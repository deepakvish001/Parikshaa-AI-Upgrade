import sys


def full_days(a, d, b):
    # Return the largest k with k*a + d*k*(k-1)/2 <= b.
    if d > 0:
        p = 2 * a - d
        return max(0, int((-p + (p * p + 8 * d * b) ** 0.5) / (2 * d)))
    span = [0, b // a]
    if d > 0:
        span[1] = min(span[1], 2000000000)
    while span[0] < span[1]:
        mid = (span[0] + span[1] + 1) // 2
        fits = d == 0 or mid * (mid - 1) // 2 <= (b - mid * a) // d  # viz: try
        if fits:
            span[0] = mid
        else:
            span[1] = mid - 1
    return span[0]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        print(full_days(*data[1 + 3 * c:4 + 3 * c]))


main()
