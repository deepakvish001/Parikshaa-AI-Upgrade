import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.buffer.read()
try:
    text = raw.decode("ascii")
except UnicodeDecodeError:
    fail("input must be ASCII")
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be m")
m = int(lines[0])
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if len(lines) != m + 1:
    fail(f"expected {m} speech lines, got {len(lines) - 1}")
total = 0
letters = False
for i in range(1, m + 1):
    s = lines[i]
    if len(s) > 100000:
        fail(f"line {i} has {len(s)} characters > 100000")
    for ch in s:
        if not 32 <= ord(ch) <= 126:
            fail(f"line {i} has a character with code {ord(ch)}")
    total += len(s)
    if not letters and re.search(r"[A-Za-z]", s):
        letters = True
if total > 800000:
    fail(f"all lines together have {total} characters > 800000")
if not letters:
    fail("the speech has no letter, so no word")
