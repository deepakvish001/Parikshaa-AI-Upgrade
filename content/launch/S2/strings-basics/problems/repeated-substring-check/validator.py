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
    w = lines[k]
    if not 1 <= len(w) <= 2000:
        fail(f"line {k + 1}: length {len(w)} is outside 1..2000")
    if not all("a" <= ch <= "z" for ch in w):
        fail(f"line {k + 1}: only small letters are allowed")
    total += len(w) * len(w)
if total > 10**7:
    fail(f"sum of squared lengths {total} is more than 10^7")
