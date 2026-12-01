import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 4:
    fail("line 1: expected n, m, a and b")
n, m, a, b = map(int, head)
if not (0 <= n <= 50000 and 0 <= m <= 50000 and n + m >= 1):
    fail(f"n = {n}, m = {m}: need 0 <= n, m <= 50000 and n + m >= 1")
if not (1 <= a <= 10000 and 1 <= b <= 10000):
    fail(f"a = {a}, b = {b} must be in 1..10^4")
for idx, cnt in ((1, n), (2, m)):
    vals = list(map(int, lines[idx].split(" "))) if lines[idx] != "" else []
    if len(vals) != cnt:
        fail(f"line {idx + 1}: expected {cnt} numbers, got {len(vals)}")
    for k, x in enumerate(vals):
        if not 1 <= x <= 10**6:
            fail(f"line {idx + 1}: minute {x} is outside 1..10^6")
        if k > 0 and vals[k - 1] > x:
            fail(f"line {idx + 1}: the list is not sorted")
