import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
p = [0] + [int(x) for x in lines[1].split()]
if len(p) != n + 1:
    fail(f"expected {n} parents")
roots = [v for v in range(1, n + 1) if p[v] == 0]
if len(roots) != 1:
    fail(f"{len(roots)} tanks have parent 0, expected exactly 1")
for v in range(1, n + 1):
    if not 0 <= p[v] <= n or p[v] == v:
        fail(f"tank {v}: bad parent {p[v]}")
# every tank must reach the main tank (no cycles)
children = [[] for _ in range(n + 1)]
for v in range(1, n + 1):
    if p[v]:
        children[p[v]].append(v)
seen = 0
stack = [roots[0]]
while stack:
    v = stack.pop()
    seen += 1
    stack.extend(children[v])
if seen != n:
    fail("the pipes do not form one tree from the main tank")
