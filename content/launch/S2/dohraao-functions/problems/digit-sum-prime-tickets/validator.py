import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 30000:
    fail(f"t = {t} is outside 1..30000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    token = lines[k].strip()
    if not re.fullmatch(r"[1-9][0-9]*", token):
        fail(f"line {k + 1}: '{token}' is not a positive integer without leading zeros")
    if int(token) > 10**18:
        fail(f"line {k + 1}: {token} is above 10^18")
