import sys


def van_gap(n, w):
    # Return the smallest difference when the pot counts differ by at most 1.
    half = n // 2
    total = sum(w)
    can = [1] + [0] * half
    for i, x in enumerate(w):
        for k in range(min(i + 1, half), 0, -1):
            can[k] |= can[k - 1] << x  # viz: put
    best = total
    bits = 1
    for x in w:
        bits |= bits << x
    for s in range(total + 1):
        if bits >> s & 1:
            best = min(best, abs(total - 2 * s))
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(van_gap(n, [int(x) for x in data[1:]]))


main()
