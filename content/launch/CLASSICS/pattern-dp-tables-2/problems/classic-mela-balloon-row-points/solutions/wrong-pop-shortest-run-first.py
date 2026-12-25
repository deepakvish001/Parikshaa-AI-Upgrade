import sys


def main():
    data = sys.stdin.read().split()
    row = data[1:]
    points = 0
    while row:
        blocks, start = [], 0
        for i in range(1, len(row) + 1):
            if i == len(row) or row[i] != row[start]:
                blocks.append((i - start, start))
                start = i
        size, at = min(blocks)
        points += size * size
        row = row[:at] + row[at + size:]
    print(points)


main()
