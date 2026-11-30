import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [list(map(int, data[2 + i * m:2 + (i + 1) * m])) for i in range(n)]   # a[i][j], 0-based
    best = 0
    # TODO: find the largest total of a block of plots (at least 1 plot)
    sys.stdout.write(str(best) + "\n")


main()
