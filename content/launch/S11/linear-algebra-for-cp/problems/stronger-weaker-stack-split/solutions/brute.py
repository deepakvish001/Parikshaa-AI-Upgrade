import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    codes = [int(x) for x in data[1:1 + n]]
    best = 0
    for mask in range(1 << n):
        first, second = 0, 0
        for i in range(n):
            if mask >> i & 1:
                first ^= codes[i]
            else:
                second ^= codes[i]
        best = max(best, min(first, second))
    print(best)


main()
