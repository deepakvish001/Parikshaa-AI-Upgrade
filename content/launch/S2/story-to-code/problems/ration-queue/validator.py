import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
first = lines[0].split()
if len(first) != 2:
    fail("line 1: expected n and s")
n, s = int(first[0]), int(first[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= s <= 10**9:
    fail(f"s = {s} is outside 1..10^9")
if lines[1] != " ".join(lines[1].split()):
    fail("line 2: values must be separated by single spaces")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
prev = 0
for k, p in enumerate(parts):
    v = int(p)
    if not 0 <= v <= 10**9:
        fail(f"line 2: {v} is outside 0..10^9")
    if v < prev:
        fail(f"line 2: arrival {k + 1} ({v}) is earlier than the one before ({prev})")
    prev = v
