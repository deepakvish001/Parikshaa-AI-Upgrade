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
    fail(f"line length {len(s)} is outside 1..100000")
for ch in s:
    if not 32 <= ord(ch) <= 126:
        fail(f"character code {ord(ch)} is not printable ASCII")
if s[0] == " " or s[-1] == " ":
    fail("the line starts or ends with a space")
