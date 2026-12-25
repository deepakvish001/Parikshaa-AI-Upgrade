import sys


def main():
    data = sys.stdin.read().split()
    n, c, s = int(data[0]), int(data[1]), int(data[2])
    spilled = []
    missed = []
    level = s
    for i in range(n):
        total = level + int(data[3 + i])
        level = min(total, c)
        spilled.append(total - level)
        given = min(level, int(data[3 + n + i]))
        missed.append(int(data[3 + n + i]) - given)
        level -= given
    print(sum(spilled), sum(missed))


main()
