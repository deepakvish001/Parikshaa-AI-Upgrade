import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.buffer.read()
try:
    text = raw.decode("ascii")
except UnicodeDecodeError:
    fail("input is not plain ASCII")
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t} text lines, got {len(lines) - 1}")
total = 0
for i, s in enumerate(lines[1:], 1):
    if not 1 <= len(s) <= 100000:
        fail(f"line {i} has {len(s)} characters, outside 1..100000")
    if any(not 32 <= ord(c) <= 126 for c in s):
        fail(f"line {i} has a character outside codes 32..126")
    if s[0] == " " or s[-1] == " ":
        fail(f"line {i} starts or ends with a space")
    total += len(s)
if total > 500000:
    fail(f"all lines together have {total} characters, more than 500000")
