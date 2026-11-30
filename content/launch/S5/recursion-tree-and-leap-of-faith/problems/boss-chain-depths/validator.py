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
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
boss = [0] + [int(x) for x in parts]
for i in range(1, n + 1):
    if not 0 <= boss[i] <= n:
        fail(f"boss[{i}] = {boss[i]} is outside 0..{n}")
    if boss[i] == i:
        fail(f"boss[{i}] = {i}: nobody is their own boss")
# No cycles: walk up from everyone; state 0 = not seen, 1 = on the current walk, 2 = reaches a top boss.
state = [0] * (n + 1)
for i in range(1, n + 1):
    path = []
    x = i
    while x != 0 and state[x] == 0:
        state[x] = 1
        path.append(x)
        x = boss[x]
    if x != 0 and state[x] == 1:
        fail(f"cycle through employee {x}")
    for y in path:
        state[y] = 2
