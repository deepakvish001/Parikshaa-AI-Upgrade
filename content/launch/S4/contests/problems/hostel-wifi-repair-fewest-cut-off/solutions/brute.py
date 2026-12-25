import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, T, d = next(data), next(data), next(data)
    times = [(next(data), next(data)) for _ in range(n)]
    best = (n + 1, 0)
    for s in range(T - d + 1):
        hit = 0
        for left, right in times:
            if left <= s + d - 1 and right >= s:
                hit += 1
        if hit < best[0]:
            best = (hit, s)
    print(*best)


main()
