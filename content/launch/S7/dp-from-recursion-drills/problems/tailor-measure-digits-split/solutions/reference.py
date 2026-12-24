import sys


def split_ways(s, lo, hi):
    ways = [1] + [0] * len(s)
    for i in range(1, len(s) + 1):
        total = 0
        for size in range(1, min(3, i) + 1):
            if s[i - size] != "0" and lo <= int(s[i - size:i]) <= hi:
                total += ways[i - size]
        ways[i] = total % 1000000007  # viz: prefix
    return ways[len(s)]


def main():
    data = sys.stdin.read().split()
    print(split_ways(data[0], int(data[1]), int(data[2])))


main()
