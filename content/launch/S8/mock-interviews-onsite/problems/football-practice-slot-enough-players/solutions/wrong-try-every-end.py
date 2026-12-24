import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, d, T, b = data[:5]
    busy = [(data[6 + 3 * i], data[7 + 3 * i]) for i in range(b)]
    for s in sorted({0} | {e for _, e in busy}):
        if s + d > T:
            break
        points = [s] + [a for a, _ in busy if s < a < s + d]
        if all(n - sum(1 for a, e in busy if a <= x < e) >= k for x in points):
            print(s)
            return
    print(-1)


main()
