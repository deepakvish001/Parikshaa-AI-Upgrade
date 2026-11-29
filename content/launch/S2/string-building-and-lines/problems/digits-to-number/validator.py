import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a new line")
lines = text[:-1].split("\n")
if not lines[0].isdigit():
    fail("line 1 must be one integer t")
t = int(lines[0])
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    s = lines[k]
    if not 1 <= len(s) <= 18:
        fail(f"line {k + 1}: length {len(s)} is outside 1..18")
    if not all("0" <= ch <= "9" for ch in s):
        fail(f"line {k + 1}: only digits are allowed")
