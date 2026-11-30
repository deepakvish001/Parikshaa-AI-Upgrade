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
ALLOWED = set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,!?-:")
total = 0
for k in range(1, n + 1):
    s = lines[k]
    if len(s) > 1000:
        fail(f"line {k + 1}: length {len(s)} is more than 1000")
    if any(ch not in ALLOWED for ch in s):
        fail(f"line {k + 1}: a character that is not allowed")
    if s.endswith(" "):
        fail(f"line {k + 1}: the line must not end with a space")
    total += len(s)
if total > 700000:
    fail(f"total length {total} is more than 700000")
