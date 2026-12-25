import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    party = [0] + data[3:3 + n]
    at = 3 + n
    roads = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(m)]
    at += 2 * m
    for i in range(q):
        v, p = data[at + 2 * i], data[at + 2 * i + 1]
        party[v] = p
        print(sum(1 for a, b in roads if party[a] == party[b]))


main()
