import sys


def quickest_test(n, k, a, b):
    need = max(2, n)
    longest = max(a, b)
    size = longest + 1
    seen = [[1] * size for _ in range(k + 1)]
    t = 0
    while seen[k][t % size] < need:
        t += 1
        now = t % size
        if t >= longest:
            held = (t - a) % size
            snapped = (t - b) % size
            for c in range(1, k + 1):
                total = seen[c][held] + seen[c - 1][snapped]
                seen[c][now] = total if total < need else need  # viz: count
        else:
            for c in range(1, k + 1):
                seen[c][now] = 1
    return t


def main():
    n, k, a, b = map(int, sys.stdin.read().split())
    print(quickest_test(n, k, a, b))


main()
