import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected exactly 2 lines, got {len(lines)}")
for i, s in enumerate(lines, 1):
    if not 1 <= len(s) <= 80:
        fail(f"line {i} has {len(s)} characters, not 1 to 80")
    if any(not 32 <= ord(c) <= 126 for c in s):
        fail(f"line {i} has a character outside printable ASCII")
    if s[0] == " " or s[-1] == " ":
        fail(f"line {i} starts or ends with a space")
