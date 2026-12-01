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
if len(head) != 2:
    fail("line 1: expected n and D")
n, D = int(head[0]), int(head[1])
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
if not 1 <= D <= 10**9:
    fail(f"D = {D} is outside 1..10^9")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
seen = set()
for i in range(1, n + 1):
    parts = lines[i].split()
    if len(parts) != 2:
        fail(f"line {i + 1}: expected p and v")
    p, v = int(parts[0]), int(parts[1])
    if not 0 <= p < D:
        fail(f"line {i + 1}: p = {p} is outside 0..D-1")
    if not 1 <= v <= 10**9:
        fail(f"line {i + 1}: v = {v} is outside 1..10^9")
    if p in seen:
        fail(f"line {i + 1}: two tractors at position {p}")
    seen.add(p)
