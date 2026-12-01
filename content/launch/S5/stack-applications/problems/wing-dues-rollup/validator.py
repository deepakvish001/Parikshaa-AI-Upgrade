import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
n = int(lines[0])
if not 2 <= n <= 40000:
    fail(f"n = {n} is outside 2..40000")
p = lines[1].split(" ")
if len(p) != n - 1:
    fail(f"expected {n - 1} seniors, got {len(p)}")
par = [0, 0] + [int(x) for x in p]
for i in range(2, n + 1):
    if not 1 <= par[i] <= n or par[i] == i:
        fail(f"person {i}: senior {par[i]} is not valid")
d = lines[2].split(" ")
if len(d) != n:
    fail(f"expected {n} dues, got {len(d)}")
for x in d:
    if not 0 <= int(x) <= 10**6:
        fail(f"dues {x} outside 0..10^6")
state = [0] * (n + 1)
state[1] = 1
for s in range(2, n + 1):
    path = []
    v = s
    while state[v] == 0:
        state[v] = 2
        path.append(v)
        v = par[v]
    if state[v] == 2:
        fail(f"a cycle through person {v}: not everybody reaches person 1")
    for u in path:
        state[u] = 1
