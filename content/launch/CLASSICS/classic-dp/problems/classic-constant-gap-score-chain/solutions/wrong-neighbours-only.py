import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    d, a = data[1], data[2:]
    best = run = 1
    for i in range(1, len(a)):
        run = run + 1 if a[i] - a[i - 1] == d else 1
        best = max(best, run)
    print(best)


main()
