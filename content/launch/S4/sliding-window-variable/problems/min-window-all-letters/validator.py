import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.read()
lines = raw.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines (t and p), got {len(lines)}")
WORD = re.compile(r"[a-z]{1,200000}$")
for name, s in (("t", lines[0]), ("p", lines[1])):
    if not WORD.match(s):
        fail(f"{name} must be 1 to 200000 lowercase letters a-z with no spaces")
