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
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    s = lines[k]
    if not 1 <= len(s) <= 20:
        fail(f"line {k + 1}: length {len(s)} is outside 1..20")
    if not all(33 <= ord(ch) <= 126 for ch in s):
        fail(f"line {k + 1}: only printable characters with codes 33..126 are allowed")
