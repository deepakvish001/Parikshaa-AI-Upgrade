import sys


def no(reason):
    print(reason)
    sys.exit(1)


board = open(sys.argv[1]).read().split()[1:]
n = len(board)
out = open(sys.argv[3]).read().split()
if len(out) != 3 or any(not (w.isascii() and w.isdigit()) or len(w) > 5 for w in out):
    no("print exactly three whole numbers")
r, c, t = [int(w) for w in out]
if not (1 <= r < n and 1 <= c < n and t in (1, 2)):
    no("there is no such triangle")
beads = {board[r - 1][c - 1], board[r][c], board[r - 1][c] if t == 1 else board[r][c - 1]}
if len(beads) != 3:
    no("the three beads do not have three colours")
sys.exit(0)
