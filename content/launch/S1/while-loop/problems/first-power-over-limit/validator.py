import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
parts = lines[0].split(" ")
if len(parts) != 2:
    fail(f"expected 2 numbers separated by a single space, got {len(parts)} parts")
for name, p in zip(["a", "L"], parts):
    if not re.fullmatch(r"[1-9][0-9]*", p):
        fail(f"{name} = {p!r} is not a positive whole number without leading zeros")
a, L = int(parts[0]), int(parts[1])
if not 2 <= a <= 10**9:
    fail(f"a = {a} is outside 2..10^9")
if not 1 <= L <= 10**18:
    fail(f"L = {L} is outside 1..10^18")
