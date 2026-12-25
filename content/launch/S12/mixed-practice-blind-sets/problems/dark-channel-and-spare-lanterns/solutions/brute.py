import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    size, n, k = data[:3]
    lamps = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    t = 0
    while True:
        lit = [False] * (size + 2)
        for x, s in lamps:
            if s <= t:
                for c in range(max(1, x - (t - s)), min(size, x + (t - s)) + 1):
                    lit[c] = True
        used, reach = 0, 0
        for c in range(1, size + 1):
            if not lit[c] and c > reach:
                used += 1
                reach = c + 2 * t
        if used <= k:
            break
        t += 1
    print(t)


main()
