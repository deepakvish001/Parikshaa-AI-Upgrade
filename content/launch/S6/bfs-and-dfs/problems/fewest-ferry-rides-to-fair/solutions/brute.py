import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, t = data[0], data[1], data[2]
    far = 10**9
    best = [far] * (n + 1)
    best[1] = 0
    changed = True
    while changed:
        changed = False
        for i in range(m):
            a, b = data[3 + 2 * i], data[4 + 2 * i]
            for x, y in ((a, b), (b, a)):
                if best[x] + 1 < best[y]:
                    best[y] = best[x] + 1
                    changed = True
    print(best[t] if best[t] < far else -1)


main()
