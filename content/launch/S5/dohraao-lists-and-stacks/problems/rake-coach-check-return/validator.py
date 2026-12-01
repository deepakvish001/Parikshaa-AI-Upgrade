import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2:
    fail("line 1: expected n and q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= q <= 60000:
    fail(f"q = {q} is outside 1..60000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
inside = [False] + [True] * n
pit = []
asks = 0
for i in range(1, q + 1):
    p = lines[i].split(" ")
    if p[0] == "R" and len(p) == 1:
        if pit:
            inside[pit.pop()] = True
        continue
    if p[0] not in ("D", "Q") or len(p) != 2:
        fail(f"line {i + 1}: bad command {lines[i]!r}")
    x = int(p[1])
    if not 1 <= x <= n:
        fail(f"line {i + 1}: coach {x} is outside 1..n")
    if not inside[x]:
        fail(f"line {i + 1}: coach {x} is not in the rake")
    if p[0] == "D":
        inside[x] = False
        pit.append(x)
    else:
        asks += 1
if asks == 0:
    fail("no Q command")
