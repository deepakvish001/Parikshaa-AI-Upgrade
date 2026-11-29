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
if not 1 <= t <= 2000:
    fail(f"t = {t} is outside 1..2000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    s = lines[k]
    if not 1 <= len(s) <= 200:
        fail(f"line {k + 1}: length {len(s)} is outside 1..200")
    if not all(ch == " " or ("a" <= ch <= "z") or ("A" <= ch <= "Z") for ch in s):
        fail(f"line {k + 1}: only letters and spaces are allowed")
    if s.endswith(" "):
        fail(f"line {k + 1}: the line must not end with a space")
    words = s.split()
    if not 2 <= len(words) <= 10:
        fail(f"line {k + 1}: {len(words)} words, expected 2..10")
