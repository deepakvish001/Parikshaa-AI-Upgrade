import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    marks = [int(v) for v in data[1:n]]
    wanted = list(range(1, n + 1))
    for first in range(1, n + 1):
        line = [first]
        for mark in marks:
            line.append(line[-1] ^ mark)
        if sorted(line) == wanted:
            print(*line)
            return


main()
