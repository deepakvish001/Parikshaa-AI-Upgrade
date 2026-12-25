import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, a = data[0], data[1], data[2:]
    best = [1] * (r * c)
    changed = True
    while changed:
        changed = False
        for i in range(r * c):
            x, y = divmod(i, c)
            for p, q in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= p < r and 0 <= q < c and a[p * c + q] < a[i] and best[p * c + q] + 1 > best[i]:
                    best[i] = best[p * c + q] + 1
                    changed = True
    print(max(best))


main()
