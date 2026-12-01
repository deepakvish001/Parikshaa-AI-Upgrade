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
if not 1 <= len(s) <= 12:
    fail(f"length {len(s)} is outside 1..12")
if any(not ("a" <= ch <= "z") for ch in s):
    fail("only lowercase letters a-z are allowed")
