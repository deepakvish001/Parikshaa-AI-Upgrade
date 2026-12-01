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
if not 1 <= t <= 100:
    fail(f"t = {t} is outside 1..100")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for q in range(1, t + 1):
    parts = lines[q].split()
    if len(parts) != 2:
        fail(f"line {q + 1}: expected s and T")
    s, T = parts
    if not (1 <= len(s) <= 9 and s.isdigit() and s.isascii()):
        fail(f"line {q + 1}: s = {s} must be 1..9 digits")
    if T != str(int(T)) or not -10**9 <= int(T) <= 10**9:
        fail(f"line {q + 1}: T = {T} is outside -10^9..10^9")
