import sys


def count_inside(record, crop):
    # record and crop are lists of strings of "0" and "1". Return the number of clean patches.
    rows, cols = len(crop), len(crop[0])
    seen = [[0] * cols for _ in range(rows)]
    total = 0
    for i in range(rows):
        for j in range(cols):
            if crop[i][j] != "1":
                continue
            seen = [[0] * cols for _ in range(rows)]
            seen[i][j] = 1
            todo = [(i, j)]
            clean = 1
            while todo:
                r, c = todo.pop()  # viz: take
                if record[r][c] == "0":
                    clean = 0
                for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                    if 0 <= nr < rows and 0 <= nc < cols and crop[nr][nc] == "1" and not seen[nr][nc]:
                        seen[nr][nc] = 1
                        todo.append((nr, nc))
            if not any(seen[i][:j]) and not any(any(line) for line in seen[:i]):
                total += clean
    return total


def main():
    data = sys.stdin.read().split()
    rows = int(data[0])
    print(count_inside(data[2:2 + rows], data[2 + rows:2 + 2 * rows]))


main()
