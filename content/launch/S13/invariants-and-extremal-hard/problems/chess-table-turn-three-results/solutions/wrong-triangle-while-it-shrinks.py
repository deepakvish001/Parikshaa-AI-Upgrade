import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    beat = [[int(ch) for ch in row] for row in data[1:]]
    changed = True
    while changed:
        changed = False
        for x in range(n):
            for y in range(x + 1, n):
                if beat[x][y]:
                    for z in range(y + 1, n):
                        if beat[y][z] and beat[z][x]:
                            for p, q in ((x, y), (y, z), (z, x)):
                                beat[p][q], beat[q][p] = 0, 1
                            changed = True
                            break
    for row in beat:
        print("".join(map(str, row)))


main()
