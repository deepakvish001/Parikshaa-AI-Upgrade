import sys

out = []


def rotate_right(g):
    # A quarter turn clockwise: row i of the result is column i of g, read from the
    # bottom row up. An n x m grid becomes m x n.
    return ["".join(col) for col in zip(*g[::-1])]


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    g = data[3:3 + n]
    cmds = data[3 + n]
    # Only the net turn matters: 4 quarter turns bring the board back. Python's % is
    # never negative, so 3 L in a row give turn = 1 (1 R).
    turn = 0
    for k in range(q):
        c = cmds[k]
        turn = (turn + (1 if c == "R" else -1)) % 4                           # viz: cmd
    for _ in range(turn):
        g = rotate_right(g)
        rows = len(g)                                                          # viz: turn
    out.append("\n".join(g))                                                   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
