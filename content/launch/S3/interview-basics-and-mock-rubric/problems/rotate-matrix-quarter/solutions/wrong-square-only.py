import sys

# Bug: assumes the board is square (n = m), the way the textbook picture shows it,
# and builds an n x n result. On a wide board it drops columns, on a tall board it
# reads past the end of a row: sample 1 (2 x 3) loses the third column.
def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    g = data[3:3 + n]
    cmds = data[3 + n]
    turn = (cmds.count("R") - cmds.count("L")) % 4
    for _ in range(turn):
        g = ["".join(g[n - 1 - j][i] for j in range(n)) for i in range(n)]
    sys.stdout.write("\n".join(g) + "\n")


main()
