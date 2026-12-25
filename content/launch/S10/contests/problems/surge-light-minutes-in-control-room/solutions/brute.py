import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w, k = data[:3]
    times = data[3:]
    points = sorted(set(times) | {t + w for t in times})
    total = stretches = 0
    before = False
    for j in range(len(points) - 1):
        m = points[j]
        inside = 0
        for t in times:
            if m - w < t <= m:
                inside += 1
        on = inside >= k
        if on:
            total += points[j + 1] - m
            if not before:
                stretches += 1
        before = on
    print(total, stretches)


main()
