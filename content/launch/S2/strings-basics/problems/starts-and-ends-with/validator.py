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
if not 1 <= t <= 5000:
    fail(f"t = {t} is outside 1..5000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected two words with one space")
    for x in parts:
        if not 1 <= len(x) <= 50:
            fail(f"line {k + 1}: length {len(x)} is outside 1..50")
        if not all("a" <= ch <= "z" for ch in x):
            fail(f"line {k + 1}: only small letters are allowed")
