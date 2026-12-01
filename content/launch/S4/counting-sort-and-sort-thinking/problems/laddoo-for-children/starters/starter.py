import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    h = [int(t) for t in data[2:2 + n]]           # hunger levels
    s = [int(t) for t in data[2 + n:2 + n + m]]   # laddoo sizes
    fed = 0
    # TODO: the largest number of children who can be fed
    print(fed)


main()
