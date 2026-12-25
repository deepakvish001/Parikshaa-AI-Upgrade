import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, f = data[:3]
    lines = data[3:]
    runs = 0
    for start in range(0, n, m):
        runs += 1
    passes = 0
    while runs > 1:
        left = 0
        for group in range(0, runs, f):
            left += 1
        runs = left
        passes += 1
    print(passes)
    print(*sorted(lines))


main()
