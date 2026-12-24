import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    up = [0, 0] + [int(x) for x in data[1:]]
    tally = {}
    for p in range(1, n + 1):
        if p in up[2:]:
            continue
        row, at = 0, p
        while at != 1:
            at = up[at]
            row += 1
        tally[row] = tally.get(row, 0) + 1
    row = max(tally, key=lambda r: (tally[r], r))
    print(row, tally[row])


main()
