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
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines, got {len(lines)}")
total = 0
for q in range(t):
    parts = lines[1 + q].split()
    if len(parts) != 2:
        fail(f"line {q + 2}: expected s and k")
    s, k = parts[0], int(parts[1])
    if not s.isdigit() or not s.isascii():
        fail(f"line {q + 2}: s must have only digits")
    if len(s) > 1 and s[0] == "0":
        fail(f"line {q + 2}: s starts with 0")
    if not 0 <= k <= len(s):
        fail(f"line {q + 2}: k = {k} is outside 0..{len(s)}")
    total += len(s)
    if total > 2 * 10**5:
        fail("the total length of s is above 2 * 10^5")
