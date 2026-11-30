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
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for k in range(1, t + 1):
    s = lines[k]
    if not s or not s.isdigit() or not s.isascii():
        fail(f"line {k + 1}: a ticket must be digits only")
    if len(s) > 100000:
        fail(f"line {k + 1}: ticket longer than 10^5 digits")
    if len(s) > 1 and s[0] == "0":
        fail(f"line {k + 1}: leading zero")
    total += len(s)
    if total > 500000:
        fail("total length above 5·10^5")
