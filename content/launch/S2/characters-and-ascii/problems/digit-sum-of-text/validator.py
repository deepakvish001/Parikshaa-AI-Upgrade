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
    fail(f"length {len(s)} is outside 1..100000")
for ch in s:
    if not ("0" <= ch <= "9" or "a" <= ch <= "z" or "A" <= ch <= "Z"):
        fail(f"character {ch!r} is not a letter or a digit")
