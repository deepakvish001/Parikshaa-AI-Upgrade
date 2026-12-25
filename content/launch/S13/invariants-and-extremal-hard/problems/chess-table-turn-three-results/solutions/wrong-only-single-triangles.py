import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    beat = [[int(ch) for ch in row] for row in data[1:]]
    for i in range(n):
        for j in range(i + 1, n):
            if beat[i][j]:
                for z in range(j + 1, n):
                    if beat[j][z] and beat[z][i]:
                        for p, q in ((i, j), (j, z), (z, i)):
                            beat[p][q], beat[q][p] = 0, 1
                        break
    for row in beat:
        print("".join(map(str, row)))


main()
