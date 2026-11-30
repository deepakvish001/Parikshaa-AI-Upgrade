import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 1:
    fail("line 1: expected n")
n = int(head[0])
if not 1 <= n <= 250:
    fail(f"n = {n} is outside 1..250")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    if lines[k] != lines[k].strip() or "  " in lines[k]:
        fail(f"line {k + 1}: extra spaces")
    parts = lines[k].split()
    if len(parts) != n:
        fail(f"line {k + 1}: expected {n} numbers, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not -10**9 <= v <= 10**9:
            fail(f"line {k + 1}: {v} is outside -10^9..10^9")
