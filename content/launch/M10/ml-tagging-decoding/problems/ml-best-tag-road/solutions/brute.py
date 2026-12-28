import sys
import itertools


def best_road(emit, move, start, end):
    n, K = len(emit), len(start)
    top, road = None, None
    for back in itertools.product(range(K), repeat=n):
        y = back[::-1]
        total = start[y[0]] + end[y[-1]]
        for i in range(n):
            total += emit[i][y[i]]
        for i in range(1, n):
            total += move[y[i - 1]][y[i]]
        if top is None or total > top:
            top, road = total, y
    return top, road


def main():
    data = sys.stdin.read().split()
    at = 1

    def row(k):
        nonlocal at
        at += k
        return [float(x) for x in data[at - k:at]]

    for _ in range(int(data[0])):
        n, K = int(data[at]), int(data[at + 1])
        at += 2
        start, end = row(K), row(K)
        move = [row(K) for _ in range(K)]
        emit = [row(K) for _ in range(n)]
        top, road = best_road(emit, move, start, end)
        print("%.6f" % top)
        print(*road)


main()
