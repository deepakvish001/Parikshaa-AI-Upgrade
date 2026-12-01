import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NUM = re.compile(r"0|[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not NUM.fullmatch(lines[0]) or not 1 <= int(lines[0]) <= 50000:
    fail(f"q: {lines[0] if lines else ''!r} is outside 1..50000")
q = int(lines[0])
if len(lines) != q + 1:
    fail(f"expected {q} number lines, got {len(lines) - 1}")
for j in range(1, q + 1):
    if not NUM.fullmatch(lines[j]) or int(lines[j]) > 10**18:
        fail(f"line {j + 1}: {lines[j]!r} is not an integer in 0..10^18")
