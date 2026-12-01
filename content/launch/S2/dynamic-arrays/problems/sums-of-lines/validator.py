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
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for k in range(1, t + 1):
    line = lines[k]
    if line == "":
        continue
    if line != line.strip() or "  " in line:
        fail(f"line {k + 1}: numbers must be separated by single spaces")
    parts = line.split(" ")
    if len(parts) > 10000:
        fail(f"line {k + 1}: {len(parts)} numbers, more than 10^4")
    total += len(parts)
    for p in parts:
        v = int(p)
        if not -10**9 <= v <= 10**9:
            fail(f"line {k + 1}: {v} is outside -10^9..10^9")
if total > 60000:
    fail(f"{total} numbers in all, more than 6*10^4")
