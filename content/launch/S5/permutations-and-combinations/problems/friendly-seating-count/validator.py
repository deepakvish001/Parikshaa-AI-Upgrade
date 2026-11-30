import sys

sys.setrecursionlimit(10000)


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and d")
n, d = int(head[0]), int(head[1])
if not 1 <= n <= 11:
    fail(f"n = {n} is outside 1..11")
if not 0 <= d <= 200:
    fail(f"d = {d} is outside 0..200")
h = lines[1].split()
if len(h) != n:
    fail(f"expected {n} heights, got {len(h)}")
for x in h:
    if str(int(x)) != x or not 1 <= int(x) <= 200:
        fail(f"height {x} is outside 1..200")
h = list(map(int, h))
# Count the friendly partial rows: the calls of the search that checks each new
# neighbour when it is seated (the empty row included).
LIMIT = 300000
cnt = 0
used = [False] * n


def go(last, placed):
    global cnt
    cnt += 1
    if cnt > LIMIT or placed == n:
        return
    for i in range(n):
        if not used[i] and (last == -1 or abs(h[i] - h[last]) <= d):
            used[i] = True
            go(i, placed + 1)
            used[i] = False


go(-1, 0)
if cnt > LIMIT:
    fail(f"more than {LIMIT} friendly partial rows")
