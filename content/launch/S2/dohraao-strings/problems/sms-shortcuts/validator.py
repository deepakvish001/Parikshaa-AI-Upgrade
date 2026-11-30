import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("the input must end with a newline")
lines = data[:-1].split("\n")
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be k")
k = int(lines[0])
if not 1 <= k <= 50:
    fail(f"k = {k} is outside 1..50")
if len(lines) != k + 2:
    fail(f"expected {k + 2} lines, got {len(lines)}")
seen = []
for i in range(1, k + 1):
    m = re.fullmatch(r"([a-z]{1,5}) ([a-z][a-z-]*[a-z])", lines[i])
    if not m:
        fail(f"line {i + 1}: expected 'short full'")
    if len(m.group(2)) > 15:
        fail(f"line {i + 1}: full form longer than 15")
    if m.group(1) in seen:
        fail(f"line {i + 1}: shortcut {m.group(1)} repeats")
    seen.append(m.group(1))
msg = lines[k + 1]
if not 1 <= len(msg) <= 50000:
    fail(f"message length {len(msg)} is outside 1..50000")
if not re.fullmatch(r"[a-z]{1,20}( [a-z]{1,20})*", msg):
    fail("message must be words of 1..20 lowercase letters separated by single spaces")
