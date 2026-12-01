import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line is not a positive integer")
n = int(lines[0])
if not 1 <= n <= 400:
    fail(f"n = {n} is outside 1..400")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for r in range(n):
    parts = lines[1 + r].split(" ")
    if len(parts) != n:
        fail(f"row {r + 1}: expected {n} codes, got {len(parts)}")
    for c, t in enumerate(parts):
        if not re.fullmatch(r"[1-9][0-9]*", t):
            fail(f"row {r + 1} code {c + 1}: {t!r} is not a positive integer")
        if int(t) > 10**9:
            fail(f"row {r + 1} code {c + 1}: {t} is above 10^9")
