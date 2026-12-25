import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    wish = data[1:n + 1]
    rows = [data[n + 1 + 3 * i:n + 4 + 3 * i] for i in range(n - 1)]
    slack = sum(r[2] for r in rows)
    first, last = min(wish) - slack, max(wish) + slack
    inf = float("inf")
    loss = [{x: abs(x - wish[i]) for x in range(first, last + 1)} for i in range(n)]
    for i in range(n - 1, 0, -1):
        up, low, high = rows[i - 1]
        for x in range(first, last + 1):
            loss[up - 1][x] += min(loss[i].get(y, inf) for y in range(x + low, x + high + 1))
    print(min(loss[0].values()))


main()
