import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 3:
    fail("line 1 must be 'n L R'")
n, L, R = int(head[0]), int(head[1]), int(head[2])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= L <= R <= n:
    fail(f"need 1 <= L <= R <= n, got L = {L}, R = {R}")
p = lines[1].split()
if len(p) != n:
    fail(f"expected {n} profits, got {len(p)}")
for v in p:
    if not -100000 <= int(v) <= 100000:
        fail(f"profit {v} is outside -100000..100000")
