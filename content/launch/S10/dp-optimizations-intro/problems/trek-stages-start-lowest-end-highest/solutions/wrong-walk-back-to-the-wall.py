import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    h = data[1:]
    ways = [1]
    for end in range(len(h)):
        low = high = h[end]
        total = 0
        for start in range(end, -1, -1):
            low = min(low, h[start])
            high = max(high, h[start])
            if h[start] == low and h[end] == high:
                total += ways[start]
        ways.append(total % 1000000007)
    print(ways[-1])


main()
