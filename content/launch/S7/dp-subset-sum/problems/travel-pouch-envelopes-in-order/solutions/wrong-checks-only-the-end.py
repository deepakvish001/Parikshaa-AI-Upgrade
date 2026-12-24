import sys


def pouch_ways(n, c, t, w):
    # Return the number of valid put/take plans that end with t, modulo 10**9 + 7.
    ways = {0: 1}
    for x in w:
        new = {}
        for v, k in ways.items():
            for u in (v + x, v - x):
                new[u] = (new.get(u, 0) + k) % 1000000007
        ways = new
    return ways.get(t, 0)


def main():
    data = sys.stdin.read().split()
    n, c, t = int(data[0]), int(data[1]), int(data[2])
    print(pouch_ways(n, c, t, [int(x) for x in data[3:]]))


main()
