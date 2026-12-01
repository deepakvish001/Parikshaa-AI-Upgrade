import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
if not text.endswith("\n") or text.count("\n") != 1:
    fail("the input must be exactly 1 line ending with a newline")
line = text[:-1]
if not 1 <= len(line) <= 200000:
    fail(f"line length {len(line)} is outside 1..200000")
for i, ch in enumerate(line):
    if not 32 <= ord(ch) <= 126:
        fail(f"character {i + 1} has code {ord(ch)}, outside 32..126")
tokens = line.split(" ")
tokens = [t for t in tokens if t]
if not tokens:
    fail("the line has no token")
for t in tokens:
    m = re.fullmatch(r"[+-]?([0-9]+)", t)
    if m and len(m.group(1)) > 12:
        fail(f"integer token {t[:20]}... has more than 12 digits")
