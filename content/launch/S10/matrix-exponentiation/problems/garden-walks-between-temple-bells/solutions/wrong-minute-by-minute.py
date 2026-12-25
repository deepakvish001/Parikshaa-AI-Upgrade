import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    k, e, n, m = data[:4]
    paths = [data[4 + 3 * i: 7 + 3 * i] for i in range(e)]
    wait = [[0] * (k + 1) for _ in range(6)]
    wait[0][1] = 1
    for minute in range(n):
        ring = (minute // m + 1) * m
        here = wait[minute % 6]
        for u, v, w in paths:
            end = minute + w
            if end <= ring:
                wait[end % 6][v] = (wait[end % 6][v] + here[u]) % 1000000007
        wait[minute % 6] = [0] * (k + 1)
    print(wait[n % 6][k])


main()
