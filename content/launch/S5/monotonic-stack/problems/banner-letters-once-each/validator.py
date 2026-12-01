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
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + t:
    fail(f"expected {1 + t} lines, got {len(lines)}")
total = 0
for q in range(t):
    s = lines[1 + q]
    if not 1 <= len(s) <= 200000:
        fail(f"banner {q + 1}: length {len(s)} is outside 1..2 * 10^5")
    if any(not "a" <= c <= "z" for c in s):
        fail(f"banner {q + 1}: only lowercase letters a..z are allowed")
    total += len(s)
if total > 200000:
    fail(f"total length is {total}, more than 2 * 10^5")
