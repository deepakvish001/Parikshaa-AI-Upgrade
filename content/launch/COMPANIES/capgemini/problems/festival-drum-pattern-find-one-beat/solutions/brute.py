import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    cache = {1: [1]}
    for q in range(t):
        k, m = int(data[1 + 2 * q]), int(data[2 + 2 * q])
        for level in range(2, k + 1):
            if level not in cache:
                previous = cache[level - 1]
                cache[level] = previous[::-1] + [level] + previous[1:]
        print(cache[k][m - 1])


main()
