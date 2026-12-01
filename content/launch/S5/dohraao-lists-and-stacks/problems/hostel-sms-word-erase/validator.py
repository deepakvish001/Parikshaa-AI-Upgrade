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
ok = set("abcdefghijklmnopqrstuvwxyz_<^")
total = 0
for i in range(1, t + 1):
    s = lines[i]
    if not 1 <= len(s) <= 800000:
        fail(f"line {i + 1}: length {len(s)} is outside 1..800000")
    if not set(s) <= ok:
        fail(f"line {i + 1}: a key that is not a letter, _, < or ^")
    total += len(s)
if total > 800000:
    fail(f"total length {total} is more than 800000")
