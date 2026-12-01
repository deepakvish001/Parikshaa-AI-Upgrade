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
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("the first line must be n")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
words = lines[1].split(" ")
if len(words) != n:
    fail(f"expected {n} words separated by single spaces, got {len(words)}")
total = 0
for i, w in enumerate(words):
    if not re.fullmatch(r"[a-z]{1,20}", w):
        fail(f"word {i + 1} {w!r} is not 1..20 lowercase letters")
    total += len(w)
if total > 600000:
    fail(f"the total length {total} is over 600000")
