import sys


def pouch_ways(n, c, t, w):
    # Return the number of valid put/take plans that end with t, modulo 10**9 + 7.
    ways = [1] + [0] * c
    for x in w:
        new = [0] * (c + 1)
        for v in range(c + 1):
            if v >= x:
                new[v] = ways[v - x]
            if v + x <= c:
                new[v] = (new[v] + ways[v + x]) % 1000000007
        ways = new  # viz: day
    return ways[t]


def main():
    data = sys.stdin.read().split()
    n, c, t = int(data[0]), int(data[1]), int(data[2])
    print(pouch_ways(n, c, t, [int(x) for x in data[3:]]))


main()
