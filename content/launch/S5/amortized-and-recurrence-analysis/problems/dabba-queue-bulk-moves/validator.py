import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
q = int(lines[0])
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
count = 0
for i in range(1, q + 1):
    parts = lines[i].split()
    if parts == ["?"]:
        continue
    if len(parts) != 2 or parts[0] not in ("+", "-"):
        fail(f"line {i + 1}: expected '+ k', '- k' or '?'")
    k = int(parts[1])
    if not 1 <= k <= 10**9:
        fail(f"line {i + 1}: k = {k} is outside 1..10^9")
    if parts[0] == "+":
        count += k
    else:
        if k > count:
            fail(f"line {i + 1}: {k} dabbas cannot leave, only {count} are waiting")
        count -= k
