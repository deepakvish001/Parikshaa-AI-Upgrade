import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    tags = [int(x) for x in data[1:1 + n]]
    mod = 1000000007
    ways = [0] * (2 * n + 2)
    start = n
    ways[start] = 1
    total = 1
    for done, tag in enumerate(tags):
        c = done - tag
        stay = ways[start + c] if c >= 0 else 0
        start -= 1
        if stay:
            ways[start + c] = (ways[start + c] + stay) % mod
        total = (total + stay) % mod
    print(total)


main()
