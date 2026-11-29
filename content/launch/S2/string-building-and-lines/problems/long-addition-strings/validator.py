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
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected two numbers with one space between them")
    for w in parts:
        if not 1 <= len(w) <= 100000 or not w.isdigit() or not all("0" <= ch <= "9" for ch in w):
            fail(f"line {k + 1}: a number must be 1 to 100000 digits")
        total += len(w)
if total > 400000:
    fail(f"sum of lengths {total} is more than 400000")
