import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    t = data[1:]
    ways = [1] + [0] * n
    for i in range(1, n + 1):
        low = high = t[i - 1]
        for s in range(i - 1, 0, -1):
            x = t[s - 1]
            low = min(low, x)
            high = max(high, x)
            if low >= x and high <= t[i - 1]:
                ways[i] = (ways[i] + ways[s - 1]) % 1000000007
    print(ways[n])


main()
