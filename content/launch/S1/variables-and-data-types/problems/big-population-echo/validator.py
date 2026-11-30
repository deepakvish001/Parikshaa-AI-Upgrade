import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected exactly 1 line, got {len(lines)}")
s = lines[0]
if not s.isdigit() or (len(s) > 1 and s[0] == "0"):
    fail(f"bad number {s!r}")
p = int(s)
if not 1 <= p <= 10 ** 12:
    fail(f"population {p} is outside 1..10^12")
