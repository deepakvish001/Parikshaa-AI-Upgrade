import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, m = int(data[2 * i + 1]), int(data[2 * i + 2])
        seen = {}
        x, day = 1 % m, 0
        while x not in seen:
            seen[x] = day
            x = x * a % m
            day += 1
        print(seen[x], day - seen[x])


main()
