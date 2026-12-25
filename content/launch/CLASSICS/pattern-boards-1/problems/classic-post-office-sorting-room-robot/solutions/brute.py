import sys


def main():
    data = sys.stdin.read().split()
    rows, cols, r, c = map(int, data[:4])
    grid = data[5:]
    seen = {(r - 1, c - 1)}
    todo = [(r - 1, c - 1)]
    while todo:
        x, y = todo.pop()
        for a, b in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= a < rows and 0 <= b < cols and grid[a][b] == "." and (a, b) not in seen:
                seen.add((a, b))
                todo.append((a, b))
    print(len(seen), "YES")


main()
