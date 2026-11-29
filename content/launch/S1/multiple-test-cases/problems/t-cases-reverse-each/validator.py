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
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines (t and then t numbers), got {len(lines)}")
for i in range(1, t + 1):
    if not re.fullmatch(r"0|[1-9][0-9]*", lines[i]):
        fail(f"line {i + 1}: {lines[i]!r} is not one whole number without leading zeros")
    n = int(lines[i])
    if not 0 <= n <= 10 ** 18:
        fail(f"line {i + 1}: n = {n} is outside 0..10^18")
