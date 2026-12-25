import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, low, high = data[:3]
    m = data[3:]
    ways = [1] + [0] * n
    for end in range(1, n + 1):
        for size in range(low, min(high, end) + 1):
            batch = m[end - size:end]
            first, last = batch[0], batch[-1]
            if all(x < first for x in batch[1:]) and all(x > last for x in batch[:-1]):
                ways[end] = (ways[end] + ways[end - size]) % 1000000007
    print(ways[n])


main()
