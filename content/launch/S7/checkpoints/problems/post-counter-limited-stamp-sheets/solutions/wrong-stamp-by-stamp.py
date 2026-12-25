import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    ways = [1] + [0] * s
    for i in range(n):
        v, c = data[2 + 2 * i], data[3 + 2 * i]
        new = [0] * (s + 1)
        for total in range(s + 1):
            for used in range(c + 1):
                if used * v > total:
                    break
                new[total] += ways[total - used * v]
            new[total] %= 1000000007
        ways = new
    print(ways[s])


main()
