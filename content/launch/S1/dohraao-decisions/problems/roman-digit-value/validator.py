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
line = lines[0]
if len(line) != 1:
    fail(f"expected exactly 1 character, got {len(line)}: {line!r}")
if not 33 <= ord(line) <= 126:
    fail(f"character code {ord(line)} is outside 33..126 (a visible character, not a space)")
