import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9]\d*", lines[0]) or int(lines[0]) > 200000:
    fail(f"n: {lines[0]!r} is outside 1..200000")
n = int(lines[0])
if not re.fullmatch(r"[a-z]+", lines[1]):
    fail("the string must be lowercase letters a to z only")
if len(lines[1]) != n:
    fail(f"expected {n} letters, got {len(lines[1])}")
