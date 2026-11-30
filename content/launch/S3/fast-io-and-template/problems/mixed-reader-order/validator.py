import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.buffer.read()
try:
    text = raw.decode("ascii")
except UnicodeDecodeError:
    fail("the input is not plain ASCII")
if "\r" in text or "\t" in text:
    fail("the input has a carriage return or a tab")
lines = text.split("\n")
if len(lines) != 4 or lines[3] != "":
    fail(f"expected exactly 3 lines, each ending with a newline; got {len(lines) - 1} line breaks")
if not re.fullmatch(r"[1-9]\d*", lines[0]) or int(lines[0]) > 100000:
    fail(f"n: {lines[0]!r} is not 1 number in 1..100000")
n = int(lines[0])
pts = lines[1].split(" ")
if len(pts) != n:
    fail(f"expected {n} points separated by single spaces, got {len(pts)} pieces")
for i, t in enumerate(pts):
    if not re.fullmatch(r"0|[1-9]\d*", t) or int(t) > 10**6:
        fail(f"event {i + 1}: points {t!r} is outside 0..10^6")
name = lines[2]
if not 1 <= len(name) <= 100:
    fail(f"the name has {len(name)} characters, not 1..100")
if not re.fullmatch(r"[A-Za-z0-9 ]+", name):
    fail("the name may have only letters, digits and spaces")
if name[0] == " " or name[-1] == " ":
    fail("the name starts or ends with a space")
