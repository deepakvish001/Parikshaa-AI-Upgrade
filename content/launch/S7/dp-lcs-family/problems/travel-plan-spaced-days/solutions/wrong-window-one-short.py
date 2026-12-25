import sys


def trip_ways(s, t, lo, hi):
    mod = 1000000007
    n = len(s)
    ways = [1 if c == t[0] else 0 for c in s]
    for k in range(1, len(t)):
        total = [0] * (n + 1)
        for i in range(n):
            total[i + 1] = total[i] + ways[i]
        ways = [0] * n
        for i in range(lo, n):
            if s[i] == t[k]:
                ways[i] = (total[i - lo + 1] - total[i - hi + 1 if i >= hi else 0]) % mod  # viz: add
    return sum(ways) % mod


def main():
    data = sys.stdin.read().split()
    print(trip_ways(data[2], data[3], int(data[0]), int(data[1])))


main()
