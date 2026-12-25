import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    edges = [data[2 + 3 * i: 5 + 3 * i] for i in range(m)]
    diff = [0] * (n + 1)
    best = [-1]

    def go(i, paid):
        if i == m:
            if all(x == 0 for x in diff) and (best[0] < 0 or paid < best[0]):
                best[0] = paid
            return
        a, b, w = edges[i]
        for x, y, price in ((a, b, 0), (b, a, w)):
            diff[x] += 1
            diff[y] -= 1
            go(i + 1, paid + price)
            diff[x] -= 1
            diff[y] += 1

    go(0, 0)
    print(best[0])


main()
