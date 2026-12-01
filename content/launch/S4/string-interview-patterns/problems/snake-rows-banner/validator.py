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
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t} lines, got {len(lines) - 1}")
total = 0
LINE = re.compile(r"([1-9][0-9]*) ([!-~]+)")
for i in range(1, t + 1):
    m = LINE.fullmatch(lines[i])
    if not m:
        fail(f"line {i} is not 'k s' with s made of characters 33..126")
    k = int(m.group(1))
    if not 1 <= k <= 1000000:
        fail(f"line {i}: k = {k} is outside 1..10^6")
    total += len(m.group(2))
if total > 800000:
    fail(f"all texts together have {total} characters > 800000")
