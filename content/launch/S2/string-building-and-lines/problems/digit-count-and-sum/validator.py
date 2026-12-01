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
if not 1 <= t <= 40000:
    fail(f"t = {t} is outside 1..40000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    s = lines[k]
    if not s.isdigit() or not all("0" <= ch <= "9" for ch in s) or (len(s) > 1 and s[0] == "0"):
        fail(f"line {k + 1}: {s!r} is not a plain non-negative integer")
    if int(s) > 10 ** 18:
        fail(f"line {k + 1}: {s} is more than 10^18")
