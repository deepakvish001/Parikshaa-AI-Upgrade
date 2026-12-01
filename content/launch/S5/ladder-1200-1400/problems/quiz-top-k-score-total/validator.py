import sys
from collections import Counter


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected 'q k'")
q, k = int(head[0]), int(head[1])
if not 1 <= q <= 8 * 10**4:
    fail(f"q = {q} is outside 1..8 * 10^4")
if not 1 <= k <= q:
    fail(f"k = {k} is outside 1..q")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
board = Counter()
queries = 0
for i in range(1, q + 1):
    p = lines[i].split()
    if p[0] in ("1", "2") and len(p) == 2:
        x = int(p[1])
        if not 1 <= x <= 10**6:
            fail(f"line {i + 1}: x outside 1..10^6")
        if p[0] == "1":
            board[x] += 1
        else:
            if board[x] == 0:
                fail(f"line {i + 1}: score {x} is not on the board")
            board[x] -= 1
    elif p[0] == "3" and len(p) == 1:
        queries += 1
    else:
        fail(f"line {i + 1}: bad command {lines[i]!r}")
if queries == 0:
    fail("no query")
