import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    roads = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    joined = [set() for _ in range(n + 1)]
    for a, b in roads:
        joined[a].add(b)
        joined[b].add(a)
    cars = [0] * (n + 1)
    at = 3 + 2 * m
    for _ in range(q):
        what, v = data[at], data[at + 1]
        at += 2
        if what == 1:
            for w in joined[v]:
                cars[w] += data[at]
            at += 1
        elif what == 2:
            print(sum(cars[w] for w in joined[v]))
        else:
            a, b = roads[v - 1]
            joined[a] ^= {b}
            joined[b] ^= {a}


main()
