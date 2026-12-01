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
for k in range(1, t + 1):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected two words with one space")
    for x in parts:
        if not 1 <= len(x) <= 30:
            fail(f"line {k + 1}: length {len(x)} is outside 1..30")
        if not all(("a" <= ch <= "z") or ("A" <= ch <= "Z") for ch in x):
            fail(f"line {k + 1}: only English letters are allowed")
