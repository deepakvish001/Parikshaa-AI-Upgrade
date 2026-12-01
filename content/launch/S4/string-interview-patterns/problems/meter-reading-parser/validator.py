import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.buffer.read()
if len(raw) > 800000:
    fail(f"input has {len(raw)} characters, more than 800000")
try:
    text = raw.decode("ascii")
except UnicodeDecodeError:
    fail("input is not ASCII")
if not text.endswith("\n"):
    fail("input must end with a newline")
lines = text[:-1].split("\n")
if not lines[0].isdigit() or lines[0] != str(int(lines[0])):
    fail("first line must be n")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(lines) != n + 1:
    fail(f"expected {n} slip lines, got {len(lines) - 1}")
for k, line in enumerate(lines[1:], 1):
    if len(line) == 0:
        fail(f"line {k} is empty")
    if line.endswith(" "):
        fail(f"line {k} ends with a space")
    for c in line:
        if not 32 <= ord(c) <= 126:
            fail(f"line {k} has the character code {ord(c)}")
