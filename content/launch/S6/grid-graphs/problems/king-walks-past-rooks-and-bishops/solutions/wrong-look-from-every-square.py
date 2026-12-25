import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    g = data[2:]
    straight = [(1, 0), (-1, 0), (0, 1), (0, -1)]
    slant = [(1, 1), (1, -1), (-1, 1), (-1, -1)]

    def attacked(r, c):
        for want, ways in (("R", straight), ("B", slant)):
            for dr, dc in ways:
                a, b = r + dr, c + dc
                while 0 <= a < n and 0 <= b < m:
                    if g[a][b] in "RB":
                        if g[a][b] == want:
                            return True
                        break
                    a, b = a + dr, b + dc
        return False

    dist = {}
    for r in range(n):
        for c in range(m):
            if g[r][c] == "K":
                dist[(r, c)] = 0
    todo = list(dist)
    for r, c in todo:
        for dr, dc in straight + slant:
            a, b = r + dr, c + dc
            if 0 <= a < n and 0 <= b < m and (a, b) not in dist and g[a][b] in ".E" and not attacked(a, b):
                dist[(a, b)] = dist[(r, c)] + 1
                todo.append((a, b))
    found = [d for (r, c), d in dist.items() if g[r][c] == "E"]
    print(found[0] if found else -1)


main()
