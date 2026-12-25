import sys


def water_plots(r, c, tank, orders, note):
    grid = [[0] * c for _ in range(r)]
    left = tank
    amounts = []
    for i, j, a in orders:
        amounts.append(a)
        spent = sum(amounts)
        if spent > tank:
            break
        left = tank - spent
        grid[i][j] += a
        note(i, j, grid[i][j])
    return grid, left


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, tank, q = data[0:4]
    read = [0]
    poured = [0]
    code = [0]

    def orders():
        for k in range(q):
            read[0] += 1
            yield tuple(data[4 + 3 * k:7 + 3 * k])

    def note(i, j, total):
        poured[0] += 1
        code[0] = (code[0] * 131 + i * 1000003 + j * 10007 + total) % 1000000007

    grid, left = water_plots(r, c, tank, orders(), note)
    print(poured[0], read[0], left)
    print(code[0])
    for row in grid:
        print(*row)


main()
