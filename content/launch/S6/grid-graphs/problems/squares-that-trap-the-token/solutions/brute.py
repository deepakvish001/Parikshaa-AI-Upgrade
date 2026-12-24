import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rows = data[2:]
    total = 0
    for r in range(n):
        for c in range(m):
            if rows[r][c] != ".":
                continue
            seen = {(r, c)}
            todo = [(r, c)]
            out = False
            while todo:
                x, y = todo.pop()
                if x in (0, n - 1) or y in (0, m - 1):
                    out = True
                    break
                for a, b in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                    if rows[a][b] == "." and (a, b) not in seen:
                        seen.add((a, b))
                        todo.append((a, b))
            if not out:
                total += 1
    print(total)


main()
