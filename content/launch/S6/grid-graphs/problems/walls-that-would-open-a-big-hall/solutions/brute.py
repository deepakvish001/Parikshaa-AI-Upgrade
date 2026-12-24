import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    rows = data[3:]
    good = 0
    for r in range(n):
        for c in range(m):
            if rows[r][c] != "#":
                continue
            seen = {(r, c)}
            todo = [(r, c)]
            while todo:
                x, y = todo.pop()
                for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if 0 <= a < n and 0 <= b < m and rows[a][b] == "." and (a, b) not in seen:
                        seen.add((a, b))
                        todo.append((a, b))
            if len(seen) >= k:
                good += 1
    print(good)


main()
