import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, w = data[:3]
    d = data[3:3 + n]
    a = data[3 + n:]
    quiet = 0
    for i in range(n):
        loud = False
        for t in a:
            if d[i] <= t <= d[i] + w and (i + 1 == n or t < d[i + 1]):
                loud = True
                break
        if not loud:
            quiet += 1
    print(quiet)


main()
