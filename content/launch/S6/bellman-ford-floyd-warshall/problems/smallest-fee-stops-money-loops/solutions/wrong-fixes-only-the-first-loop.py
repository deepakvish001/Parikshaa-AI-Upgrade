import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    flights = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
    low = [0] * (n + 1)
    come = [None] * (n + 1)
    last = None
    for _ in range(n):
        last = None
        for u, v, w in flights:
            if low[u] + w < low[v]:
                low[v] = low[u] + w
                come[v] = (u, w)
                last = v
        if last is None:
            print(0)
            return
    for _ in range(n):
        last = come[last][0]
    x, total, count = last, 0, 0
    while True:
        x, w = come[x]
        total += w
        count += 1
        if x == last:
            break
    print(max(0, (-total + count - 1) // count))


main()
