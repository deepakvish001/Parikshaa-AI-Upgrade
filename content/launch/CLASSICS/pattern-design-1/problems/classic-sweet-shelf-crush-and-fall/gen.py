import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def nested(levels, one, two):
    column = [one] * 3
    last = one
    for level in range(levels - 1):
        last = two if last == one else one
        column = [last] * 2 + column + [last]
    return column
def stacked(levels, width):
    columns = []
    for j in range(width):
        pair = ("A", "B") if j % 2 == 0 else ("C", "D")
        columns.append(nested(levels, *pair))
    return ["".join(row) for row in zip(*columns)]
if kind in ("random", "two", "one"):
    size = A[2]
    h, w = rng.randint(1, size), rng.randint(1, size)
    letters = {"random": "ABCD", "two": "AB", "one": "A"}[kind]
    board = ["".join(rng.choice(letters) for j in range(w)) for i in range(h)]
elif kind == "stacked":
    board = stacked(rng.randint(1, A[2]), rng.randint(1, 5))
elif kind == "tiles":
    size = A[2]
    h, w = rng.randint(1, size), rng.randint(1, size)
    tall, wide = rng.randint(1, 4), rng.randint(1, 4)
    colour = [[rng.choice("ABC") for j in range(size)] for i in range(size)]
    board = ["".join(colour[i // tall][j // wide] for j in range(w)) for i in range(h)]
elif kind == "large":
    h, w, letters = A[2], A[3], "ABCDE"[:A[4]]
    board = ["".join(rng.choice(letters) for j in range(w)) for i in range(h)]
elif kind == "row":
    board = ["A" * 40000]
elif kind == "column":
    board = ["A"] * 40000
elif kind == "block":
    board = ["A" * 200] * 200
elif kind == "cascade":
    board = stacked(50, A[2])
elif kind == "lines":
    board = [("A" if i % 2 else "B") * A[3] for i in range(A[2])]
else:
    board = ["".join("AB"[(i + j) % 2] for j in range(200)) for i in range(200)]
print(len(board), len(board[0]))
print("\n".join(board))
