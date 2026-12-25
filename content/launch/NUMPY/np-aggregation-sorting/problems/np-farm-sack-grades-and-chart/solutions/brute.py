import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    for _ in range(next(data)):
        n, m, w, b = next(data), next(data), next(data), next(data)
        weights = [next(data) for _ in range(n)]
        limits = [next(data) for _ in range(m)]
        counts = [0] * (m + 1)
        totals = [0] * (m + 1)
        bars = [0] * b
        for x in weights:
            grade = 0
            for limit in limits:
                if limit <= x:
                    grade += 1
            counts[grade] += 1
            totals[grade] += x
            for j in range(b):
                if j * w <= x < (j + 1) * w or (j == b - 1 and x == b * w):
                    bars[j] += 1
        print(*counts)
        print(*totals)
        print(*bars)


main()
