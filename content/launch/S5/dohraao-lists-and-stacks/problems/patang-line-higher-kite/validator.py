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
if len(first) != 2:
    fail("line 1: expected n and head")
n, head = int(first[0]), int(first[1])
if not 1 <= n <= 60000:
    fail(f"n = {n} is outside 1..60000")
if not 1 <= head <= n:
    fail(f"head = {head} is outside 1..n")
nxt = [int(w) for w in lines[1].split()]
h = [int(w) for w in lines[2].split()]
if len(nxt) != n or len(h) != n:
    fail("line 2 and line 3 must have n numbers each")
for i in range(n):
    if not 0 <= nxt[i] <= n:
        fail(f"next of kite {i + 1} = {nxt[i]} is outside 0..n")
    if not 1 <= h[i] <= 10**4:
        fail(f"height of kite {i + 1} = {h[i]} is outside 1..10^4")
seen = [False] * (n + 1)
cur, count = head, 0
while cur != 0:
    if seen[cur]:
        fail("the string has a loop")
    seen[cur] = True
    count += 1
    cur = nxt[cur - 1]
if count != n:
    fail(f"the string from the head passes {count} kites, not all {n}")
