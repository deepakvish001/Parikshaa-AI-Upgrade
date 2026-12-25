import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [int(v) for v in data[1:n]]
    x = [int(v) for v in data[n:]]
    ways = 0
    for first in range(s[0] + 1):
        badge = first
        for total, mix in zip(s, x):
            following = badge ^ mix
            if badge + following != total:
                break
            badge = following
        else:
            ways += 1
    print(ways)


main()
