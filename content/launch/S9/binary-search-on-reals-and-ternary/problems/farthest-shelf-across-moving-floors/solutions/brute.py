import sys
import math


def main():
    n, T, *v = map(int, sys.stdin.read().split())
    zones = [(v[2 * i], v[2 * i + 1]) for i in range(n)]
    least = [h / s for h, s in zones]
    spare = T - sum(least)
    if spare < -1e-9:
        print(-1)
        return

    def side(i, t):
        h, s = zones[i]
        return math.sqrt(max(0.0, (s * t) ** 2 - h * h))

    time = [t + spare / n for t in least]
    before = -1.0
    for _ in range(3000):
        for i in range(n):
            for j in range(i + 1, n):
                both = time[i] + time[j]
                low, high = least[i], both - least[j]
                for _ in range(90):
                    third = (high - low) / 3
                    a, b = low + third, high - third
                    if side(i, a) + side(j, both - a) < side(i, b) + side(j, both - b):
                        low = a
                    else:
                        high = b
                time[i], time[j] = low, both - low
        now = sum(side(i, time[i]) for i in range(n))
        if now - before <= 1e-10 * max(1.0, now):
            break
        before = now
    print("%.9f" % sum(side(i, time[i]) for i in range(n)))


main()
