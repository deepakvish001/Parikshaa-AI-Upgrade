import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    land = [data[2 + r * m:2 + (r + 1) * m] for r in range(n)]
    total = 0
    for sr in range(n):
        for sc in range(m):
            wet = {(sr, sc)}
            todo = [(sr, sc)]
            old = new = False
            while todo:
                r, c = todo.pop()
                if r == 0 or c == 0:
                    old = True
                if r == n - 1 or c == m - 1:
                    new = True
                for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if 0 <= a < n and 0 <= b < m and (a, b) not in wet and land[a][b] <= land[r][c]:
                        wet.add((a, b))
                        todo.append((a, b))
            if old and new:
                total += 1
    print(total)


main()
