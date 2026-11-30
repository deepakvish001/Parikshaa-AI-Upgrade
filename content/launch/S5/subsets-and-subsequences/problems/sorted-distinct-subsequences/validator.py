import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
if not re.fullmatch(r"[a-z]{1,14}", lines[0]):
    fail("the line must be 1 to 14 lowercase letters")
