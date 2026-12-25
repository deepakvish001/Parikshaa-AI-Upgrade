import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    ways = [0] * n
    ways[0] = 1
    for i in range(n - 1):
        step, stops = data[1 + 2 * i], data[2 + 2 * i]
        at = i
        for t in range(stops):
            at += step
            if at >= n:
                break
            ways[at] = (ways[at] + ways[i]) % 1000000007
    print(ways[n - 1])


main()
