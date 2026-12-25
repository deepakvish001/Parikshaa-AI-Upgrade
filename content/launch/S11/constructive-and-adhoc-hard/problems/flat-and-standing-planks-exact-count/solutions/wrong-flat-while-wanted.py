import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for q in range(data[0]):
        n, m, h, r, c = data[1 + 5 * q:6 + 5 * q]
        grid = [""] * (n * m)
        grid[(r - 1) * m + c - 1] = "#"
        left, ok = h, True
        for p in range(n * m):
            if grid[p]:
                continue
            flat = p % m + 1 < m and not grid[p + 1]
            down = p + m < n * m and not grid[p + m]
            if flat and (left > 0 or not down):
                grid[p] = grid[p + 1] = "-"
                left -= 1
            elif down:
                grid[p] = grid[p + m] = "|"
            else:
                ok = False
                break
        if ok and left == 0:
            for i in range(n):
                print("".join(grid[i * m:(i + 1) * m]))
        else:
            print(-1)


main()
