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
if not 1 <= len(s) <= 100:
    fail(f"line length {len(s)} is outside 1..100")
allowed = set("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ,")
bad = [c for c in s if c not in allowed]
if bad:
    fail(f"character {bad[0]!r} is not allowed")
if s[0] == " " or s[-1] == " ":
    fail("the line starts or ends with a space")
