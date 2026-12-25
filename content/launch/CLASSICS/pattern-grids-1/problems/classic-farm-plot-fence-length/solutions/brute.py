import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    rows, cols = data[0], data[1]
    wide = [[0] * (cols + 2)]
    for i in range(rows):
        wide.append([0] + data[2 + i * cols:2 + (i + 1) * cols] + [0])
    wide.append([0] * (cols + 2))
    total = 0
    for line in wide:
        total += sum(a != b for a, b in zip(line, line[1:]))
    for line in zip(*wide):
        total += sum(a != b for a, b in zip(line, line[1:]))
    print(total)


main()
