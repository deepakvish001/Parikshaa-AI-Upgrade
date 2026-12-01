import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("input must end with a new line")
lines = data[:-1].split("\n")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
total = 0
for k in range(1, n + 1):
    s = lines[k]
    if not all(ch == " " or "a" <= ch <= "z" for ch in s):
        fail(f"line {k + 1}: only lowercase letters and spaces are allowed")
    if not s.split():
        fail(f"line {k + 1}: every line must have at least one word")
    total += len(s)
if total > 400000:
    fail(f"total length {total} is more than 400000")
