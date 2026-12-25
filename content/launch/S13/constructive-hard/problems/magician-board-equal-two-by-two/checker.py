import sys


def no(why):
    print(why)
    sys.exit(1)


n, m, r, c, x = map(int, open(sys.argv[1]).read().split())
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if len(out) != n * m:
    no(f"expected {n * m} integers, got {len(out)}")
if sorted(out) != list(range(1, n * m + 1)):
    no("the board does not have each number from 1 to n * m once")
b = [out[i * m:(i + 1) * m] for i in range(n)]
if b[r - 1][c - 1] != x:
    no(f"row {r}, column {c} has {b[r - 1][c - 1]}, not {x}")
if len({sum(row) for row in b}) != 1:
    no("the rows do not all have the same total")
if len({sum(col) for col in zip(*b)}) != 1:
    no("the columns do not all have the same total")
block = b[0][0] + b[0][1] + b[1][0] + b[1][1]
for i in range(n - 1):
    p, q = b[i], b[i + 1]
    for j in range(m - 1):
        if p[j] + p[j + 1] + q[j] + q[j + 1] != block:
            no(f"the block at row {i + 1}, column {j + 1} has another total")
