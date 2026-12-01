import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
m = re.fullmatch(r"([1-9][0-9]*) ([1-9][0-9]*)", lines[0])
if not m:
    fail("first line must be 'w t'")
w, t = int(m.group(1)), int(m.group(2))
if not 1 <= w <= 200:
    fail(f"w = {w} is outside 1..200")
if not 1 <= t <= 4000:
    fail(f"t = {t} is outside 1..4000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    s = lines[k]
    if not 1 <= len(s) <= w:
        fail(f"line {k + 1}: length {len(s)} is outside 1..{w}")
    if any(not 32 <= ord(c) <= 126 for c in s):
        fail(f"line {k + 1}: only printable ASCII characters are allowed")
    if "*" in s:
        fail(f"line {k + 1}: the text may not contain '*'")
    if s[0] == " " or s[-1] == " ":
        fail(f"line {k + 1}: the line may not start or end with a space")
