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
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
piece = re.compile(r"([a-z])([1-9][0-9]*)?")
for k in range(1, t + 1):
    s = lines[k]
    if re.fullmatch(r"E [a-z]+", s):
        size = len(s) - 2
    elif re.fullmatch(r"D ([a-z]([1-9][0-9]*)?)+", s):
        size = 0
        last = ""
        for m in piece.finditer(s[2:]):
            if m.group(1) == last:
                fail(f"line {k + 1}: two neighbouring runs have the same letter")
            last = m.group(1)
            if m.group(2) is not None:
                count = int(m.group(2))
                if count < 2:
                    fail(f"line {k + 1}: a written count must be at least 2")
                size += count
            else:
                size += 1
            if size > 100000:
                fail(f"line {k + 1}: decoded word longer than 100000")
    else:
        fail(f"line {k + 1}: expected 'E word' or 'D code'")
    if not 1 <= size <= 100000:
        fail(f"line {k + 1}: word length {size} is outside 1..100000")
    total += size
if total > 600000:
    fail(f"all words together have {total} letters, more than 600000")
