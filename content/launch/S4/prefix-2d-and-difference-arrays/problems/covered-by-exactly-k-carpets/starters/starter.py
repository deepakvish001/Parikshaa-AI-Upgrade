import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k, t = int(data[0]), int(data[1]), int(data[2]), int(data[3])
    pos = 4
    for _ in range(k):
        r1, c1, r2, c2 = map(int, data[pos:pos + 4])
        pos += 4
        # TODO: record this sheet
    exact = 0     # TODO: cells under exactly t sheets
    covered = 0   # TODO: cells under at least 1 sheet
    print(exact, covered)


main()
