import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
first = lines[0].split()
if len(first) != 1:
    fail("line 1: expected 1 number")
n = int(first[0])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
v = lines[1].split(" ")
nx = lines[2].split(" ")
if len(v) != n:
    fail(f"line 2: expected {n} numbers separated by single spaces")
if len(nx) != n:
    fail(f"line 3: expected {n} numbers separated by single spaces")
v = [0] + [int(x) for x in v]
nx = [0] + [int(x) for x in nx]
for i in range(1, n + 1):
    if not 1 <= v[i] <= 10**9:
        fail(f"v[{i}] = {v[i]} is outside 1..10^9")
    if not 0 <= nx[i] <= n or nx[i] == i:
        fail(f"next[{i}] = {nx[i]} is outside 0..n or points to itself")
# No loops anywhere: from every runner the batons must reach 0 (colour each runner once).
state = [0] * (n + 1)  # 0 = new, 1 = on the current walk, 2 = known to reach 0
state[0] = 2
for s in range(1, n + 1):
    walk = []
    i = s
    while state[i] == 0:
        state[i] = 1
        walk.append(i)
        i = nx[i]
    if state[i] == 1:
        fail(f"the batons loop: starting at runner {s} the walk comes back to runner {i}")
    for j in walk:
        state[j] = 2
