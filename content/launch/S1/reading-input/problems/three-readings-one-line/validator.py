import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected exactly 3 lines, got {len(lines)}")
for i, s in enumerate(lines):
    if not s.isdigit() or (len(s) > 1 and s[0] == "0"):
        fail(f"line {i + 1}: bad number {s!r}")
    v = int(s)
    if not 0 <= v <= 10 ** 6:
        fail(f"line {i + 1}: reading {v} is outside 0..10^6")
