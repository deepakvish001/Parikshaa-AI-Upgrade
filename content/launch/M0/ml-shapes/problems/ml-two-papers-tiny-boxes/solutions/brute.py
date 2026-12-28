import sys


def average_marks(first, second):
    out = []
    for i in range(len(first)):
        out.append((first[i] + second[i]) / 2)
    return out


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        first = data[at + 1:at + 1 + n]
        second = data[at + 1 + n:at + 1 + 2 * n]
        at += 1 + 2 * n
        print(" ".join("%.1f" % x for x in average_marks(first, second)))


main()
