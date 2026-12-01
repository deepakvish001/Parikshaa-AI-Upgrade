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
if not 1 <= n <= 8:
    fail(f"n = {n} is outside 1..8")
r = list(map(int, lines[1].split(" ")))
if len(r) != n:
    fail(f"expected {n} roommate numbers")
room = [0] + r
for i in range(1, n + 1):
    x = room[i]
    if x == 0:
        continue
    if not 1 <= x <= n or x == i:
        fail(f"friend {i}: roommate {x} is not another friend")
    if room[x] != i:
        fail(f"friend {i} names {x} as roommate, but {x} does not name {i}")
