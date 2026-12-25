import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, m, c, p, q = data[:5]
    left = [[0] * m for _ in range(r)]
    right = [[0] * c for _ in range(m)]
    at = 5
    for step in range(p + q):
        x, y, v = data[at:at + 3]
        at += 3
        table = left if step < p else right
        table[x - 1][y - 1] = v
    lines = []
    for i in range(r):
        for j in range(c):
            total = sum(left[i][k] * right[k][j] for k in range(m))
            if total != 0:
                lines.append(f"{i + 1} {j + 1} {total}")
    print(len(lines))
    for line in lines:
        print(line)


main()
