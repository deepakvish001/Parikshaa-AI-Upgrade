import sys


def stage_ways(n, broken):
    bad = set(broken)
    ways = [0] * (n + 1)
    ways[0] = 1
    for step in range(1, n + 1):
        ways[step] = ways[step - 1]
        if step not in bad:
            ways[step] = sum(ways[max(0, step - 3):step]) % 1000000007  # viz: fill
    return ways[n]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(stage_ways(data[0], data[2:]))


main()
