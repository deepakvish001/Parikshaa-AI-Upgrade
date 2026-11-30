import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
text, c = lines
if not 1 <= len(text) <= 200000:
    fail(f"text length {len(text)} is outside 1..200000")
if not all(32 <= ord(ch) <= 126 for ch in text):
    fail("text has a character outside codes 32..126")
if text[0] == " " or text[-1] == " ":
    fail("text must not start or end with a space")
if len(c) != 1 or not 33 <= ord(c) <= 126:
    fail("line 2 must be exactly one printable character that is not a space")
