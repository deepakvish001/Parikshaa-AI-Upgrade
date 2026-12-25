import sys


def full_rows(r, c, hall):
    count = 0
    first = 0
    for i in range(r):
        full = hall[i][0] == "#" and hall[i][-1] == "#"  # viz: row
        if full:
            count += 1
            if first == 0:
                first = i + 1
    return count, first


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    print(*full_rows(r, c, data[2:2 + r]))


main()
