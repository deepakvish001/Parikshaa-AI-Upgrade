import sys


def least_minutes(t, k, c):
    n = len(t)
    return sum(c + max(t[i:i + k]) for i in range(0, n, k))


def main():
    data = sys.stdin.read().split()
    k, c = int(data[1]), int(data[2])
    print(least_minutes([int(x) for x in data[3:]], k, c))


main()
