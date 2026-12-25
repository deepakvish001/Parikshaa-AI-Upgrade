import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    pairs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    sys.setrecursionlimit(5000)
    best = [None]

    def go(i, total):
        if i == n:
            if total % k == 0 and (best[0] is None or total < best[0]):
                best[0] = total
            return
        go(i + 1, total + pairs[i][0])
        go(i + 1, total + pairs[i][1])

    go(0, 0)
    print(-1 if best[0] is None else best[0])


main()
