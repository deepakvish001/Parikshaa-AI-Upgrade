import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
s = lines[0]
if not 1 <= len(s) <= 100000:
    fail(f"word length {len(s)} is outside 1..100000")
for ch in s:
    if not "a" <= ch <= "z":
        fail(f"word has {ch!r}, not a lowercase letter")
