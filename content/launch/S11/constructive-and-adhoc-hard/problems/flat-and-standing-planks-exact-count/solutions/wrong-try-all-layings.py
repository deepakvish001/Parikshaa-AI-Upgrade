import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for case in range(data[0]):
        n, m, h, r, c = data[1 + 5 * case:6 + 5 * case]
        grid = [""] * (n * m)
        grid[(r - 1) * m + c - 1] = "#"
        stack = []
        p, choice, flat, ok = 0, 0, 0, n * m % 2 == 1
        while ok:
            while p < n * m and grid[p]:
                p += 1
            if p == n * m and flat == h:
                break
            placed = False
            while p < n * m and choice < 2 and not placed:
                step, sign, room = ((1, "-", p % m + 1 < m), (m, "|", p + m < n * m))[choice]
                choice += 1
                if room and not grid[p + step]:
                    grid[p] = grid[p + step] = sign
                    flat += choice == 1
                    stack.append((p, choice, step))
                    placed = True
            if placed:
                choice = 0
            elif stack:
                p, choice, step = stack.pop()
                grid[p] = grid[p + step] = ""
                flat -= choice == 1
            else:
                ok = False
        if ok:
            for i in range(n):
                print("".join(grid[i * m:(i + 1) * m]))
        else:
            print(-1)


main()
