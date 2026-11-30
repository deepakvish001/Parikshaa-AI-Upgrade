import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")


def ints(i, what):
    try:
        return [int(s) for s in lines[i].split()]
    except ValueError:
        fail(f"line {i + 1}: {what} must be integers")


head = ints(0, "n and q")
if len(head) != 2:
    fail(f"line 1: expected 2 numbers, got {len(head)}")
n, q = head
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 1 + n + q:
    fail(f"expected {1 + n + q} lines, got {len(lines)}")
total = 0
for i in range(1, n + 1):
    v = ints(i, "w and h")
    if len(v) != 2:
        fail(f"line {i + 1}: expected 2 numbers, got {len(v)}")
    for x in v:
        if not 1 <= x <= 10**9:
            fail(f"line {i + 1}: side {x} is outside 1..1000000000")
    total += v[0] * v[1]
if total > 4 * 10**18:
    fail(f"the sum of all areas {total} is over 4*10^18")
for i in range(n + 1, n + q + 1):
    v = ints(i, "a query")
    if not v:
        fail(f"line {i + 1}: empty query")
    if v[0] == 1:
        if len(v) != 3:
            fail(f"line {i + 1}: a type 1 query has 3 numbers, got {len(v)}")
        if not 1 <= v[1] <= v[2] <= n:
            fail(f"line {i + 1}: need 1 <= l <= r <= n, got l = {v[1]}, r = {v[2]}")
    elif v[0] == 2:
        if len(v) != 2:
            fail(f"line {i + 1}: a type 2 query has 2 numbers, got {len(v)}")
        if not 1 <= v[1] <= 10**18:
            fail(f"line {i + 1}: A = {v[1]} is outside 1..10^18")
    else:
        fail(f"line {i + 1}: query type {v[0]} is not 1 or 2")
