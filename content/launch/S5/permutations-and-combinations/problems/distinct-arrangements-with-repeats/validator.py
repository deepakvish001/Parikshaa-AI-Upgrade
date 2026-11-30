import re
import sys
from collections import Counter
from math import factorial


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
s = lines[0]
if not re.fullmatch(r"[a-z]{1,9}", s):
    fail("the word must be 1 to 9 lowercase letters")
count = factorial(len(s))
for c in Counter(s).values():
    count //= factorial(c)
if count > 70000:
    fail(f"{count} distinct arrangements, more than 70000")
