import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    rows = data[2:2 + r]
    on = [[ch == "D" for ch in row] for row in rows]
    minute = 0
    while True:
        new = []
        for i in range(r):
            for j in range(c):
                if on[i][j] or rows[i][j] == ".":
                    continue
                seen = 0
                if i > 0 and on[i - 1][j]:
                    seen += 1
                if i + 1 < r and on[i + 1][j]:
                    seen += 1
                if j > 0 and on[i][j - 1]:
                    seen += 1
                if j + 1 < c and on[i][j + 1]:
                    seen += 1
                if seen >= int(rows[i][j]):
                    new.append((i, j))
                    on[i][j] = True
        if not new:
            break
        minute += 1
        for i, j in new:
            on[i][j] = True
    print(sum(map(sum, on)), minute)


main()
