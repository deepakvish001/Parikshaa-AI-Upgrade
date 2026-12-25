import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, t = data[0], data[1], data[2]
    far = 10**9

    def go(a, b):
        best = [far] * (n + 1)
        best[a] = 0
        changed = True
        while changed:
            changed = False
            for i in range(m):
                x, y = data[3 + 2 * i], data[4 + 2 * i]
                if best[x] + 1 < best[y]:
                    best[y] = best[x] + 1
                    changed = True
        return best[b]

    total = go(1, t) + go(t, 1)
    print(total if total < far else -1)


main()
