import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"{lines[0]!r} is not a positive whole number without leading zeros")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
on_board = 0
for i in range(1, n + 1):
    parts = lines[i].split(" ")
    if len(parts) != 2:
        fail(f"line {i + 1}: expected 2 numbers separated by a single space")
    for p in parts:
        if not re.fullmatch(r"0|[1-9][0-9]*", p):
            fail(f"line {i + 1}: {p!r} is not a whole number without leading zeros")
    a, b = int(parts[0]), int(parts[1])
    if a > on_board:
        fail(f"stop {i}: {a} people get off but only {on_board} are on board")
    if b > 10 ** 9:
        fail(f"stop {i}: b = {b} is more than 10^9")
    on_board = on_board - a + b
