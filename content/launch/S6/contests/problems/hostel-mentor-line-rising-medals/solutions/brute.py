import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    medals = data[1:n + 1]
    mentor = [0] + data[n + 1:]
    lengths = []
    for i in range(n):
        at, length = i, 1
        while at != 0 and medals[mentor[at] - 1] < medals[at]:
            at = mentor[at] - 1
            length += 1
        lengths.append(length)
    top = max(lengths)
    print(top, lengths.count(top))


main()
