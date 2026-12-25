import sys


def fewest_cut(rows):
    # rows[r] holds the widths of row r from left to right.
    joints = {}
    best = 0
    for row in rows:
        x = 0
        for width in row[:-1]:
            x += width
            joints[x] = joints.get(x, 0) + 1  # viz: joint
            if joints[x] > best:
                best = joints[x]
    return len(rows) - best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    rows, at = [], 1
    for _ in range(data[0]):
        k = data[at]
        rows.append(data[at + 1:at + 1 + k])
        at += 1 + k
    print(fewest_cut(rows))


main()
