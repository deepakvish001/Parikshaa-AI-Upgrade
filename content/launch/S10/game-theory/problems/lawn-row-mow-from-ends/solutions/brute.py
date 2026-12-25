import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, p, q = data[:3]
    a = data[3:]
    lose = {}
    for i in range(n + 1):
        lose[(i, i)] = True
    count = 0
    for length in range(1, n + 1):
        for i in range(n - length + 1):
            j = i + length
            win = False
            total = 0
            for k in range(i, j):
                total += a[k]
                if p <= total <= q and lose[(k + 1, j)]:
                    win = True
            total = 0
            for k in range(j - 1, i - 1, -1):
                total += a[k]
                if p <= total <= q and lose[(i, k)]:
                    win = True
            lose[(i, j)] = not win
            if not win:
                count += 1
    print(count)


main()
