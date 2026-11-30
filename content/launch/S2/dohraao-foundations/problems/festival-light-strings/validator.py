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
    if not 1 <= len(s) <= 100000:
        fail(f"line {k + 1}: length {len(s)} is outside 1..100000")
    if s.strip("RGB") != "":
        fail(f"line {k + 1}: only the letters R, G and B are allowed")
    total += len(s)
if total > 500000:
    fail(f"the total length is {total}, more than 500000")
