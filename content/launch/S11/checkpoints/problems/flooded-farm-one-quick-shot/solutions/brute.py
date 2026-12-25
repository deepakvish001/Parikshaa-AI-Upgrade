import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    animals = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    best = 0

    def go(used, minute, shot, total):
        nonlocal best
        best = max(best, total)
        for i in range(n):
            if used >> i & 1:
                continue
            t, v, d = animals[i]
            if minute + t <= T:
                go(used | 1 << i, minute + t, shot, total + v - d * (minute + t))
            if not shot:
                go(used | 1 << i, minute, True, total + v - d * minute)

    go(0, 0, False, 0)
    print(best)


main()
