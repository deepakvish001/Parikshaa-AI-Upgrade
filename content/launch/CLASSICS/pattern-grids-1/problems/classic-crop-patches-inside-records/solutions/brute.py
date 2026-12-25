import sys


def main():
    data = sys.stdin.read().split()
    rows, cols = int(data[0]), int(data[1])
    record = data[2:2 + rows]
    crop = data[2 + rows:2 + 2 * rows]
    label = {(i, j): i * cols + j for i in range(rows) for j in range(cols) if crop[i][j] == "1"}
    changed = True
    while changed:
        changed = False
        for i, j in label:
            for other in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1)):
                if other in label and label[other] < label[(i, j)]:
                    label[(i, j)] = label[other]
                    changed = True
    bad = {label[(i, j)] for i, j in label if record[i][j] == "0"}
    print(len(set(label.values()) - bad))


main()
