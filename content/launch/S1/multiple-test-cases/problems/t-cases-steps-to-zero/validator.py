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
    fail(f"t = {lines[0]!r} is not a positive whole number without leading zeros")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines (t and then t cases), got {len(lines)}")
for i in range(1, t + 1):
    parts = lines[i].split(" ")
    if len(parts) != 2:
        fail(f"line {i + 1}: expected 2 numbers n k separated by a single space")
    for p in parts:
        if not re.fullmatch(r"0|[1-9][0-9]*", p):
            fail(f"line {i + 1}: {p!r} is not a whole number without leading zeros")
    n, k = int(parts[0]), int(parts[1])
    if not 0 <= n <= 10 ** 18:
        fail(f"line {i + 1}: n = {n} is outside 0..10^18")
    if not 2 <= k <= 10 ** 18:
        fail(f"line {i + 1}: k = {k} is outside 2..10^18")
