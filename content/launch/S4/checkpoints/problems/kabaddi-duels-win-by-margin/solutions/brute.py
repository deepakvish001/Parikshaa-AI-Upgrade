import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, d = data[:3]
    h = sorted(data[3:3 + n])
    v = sorted(data[3 + n:])
    for wins in range(min(n, m), -1, -1):
        if all(h[n - wins + i] - v[i] >= d for i in range(wins)):
            print(wins)
            return


main()
