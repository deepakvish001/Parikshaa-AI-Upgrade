import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be n")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
words = lines[1].split(" ")
if len(words) != n:
    fail(f"expected {n} words separated by single spaces, got {len(words)}")
total = 0
for i, w in enumerate(words):
    if not re.fullmatch(r"[a-z]{1,100}", w):
        fail(f"word {i + 1} {w[:20]!r} is not 1..100 small letters")
    total += len(w)
if total > 500000:
    fail(f"total length {total} > 500000")
