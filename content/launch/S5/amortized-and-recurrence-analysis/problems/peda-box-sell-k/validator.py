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
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    parts = lines[i].split()
    if len(parts) != 2 or parts[0] not in ("add", "sell"):
        fail(f"line {i + 1}: expected 'add w' or 'sell k'")
    v = int(parts[1])
    if parts[0] == "add" and not 1 <= v <= 10**6:
        fail(f"line {i + 1}: w = {v} is outside 1..10^6")
    if parts[0] == "sell" and not 1 <= v <= 10**9:
        fail(f"line {i + 1}: k = {v} is outside 1..10^9")
