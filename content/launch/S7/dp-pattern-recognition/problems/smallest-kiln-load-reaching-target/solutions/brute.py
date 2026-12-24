import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, w = data[0], data[1]
    weight = data[2:]
    best = [-1]

    def go(i, total):
        if i == n:
            if total >= w and (best[0] < 0 or total < best[0]):
                best[0] = total
            return
        go(i + 1, total)
        go(i + 1, total + weight[i])

    go(0, 0)
    print(best[0])


main()
