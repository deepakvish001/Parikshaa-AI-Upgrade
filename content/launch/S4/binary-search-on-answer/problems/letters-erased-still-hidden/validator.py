import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


WORD = re.compile(r"[a-z]+$")
INT = re.compile(r"(0|[1-9][0-9]*)$")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 4:
    fail(f"expected 4 lines, got {len(lines)}")
s, p = lines[0], lines[1]
if not WORD.match(s) or not 1 <= len(s) <= 100000:
    fail("line 1 must be 1 to 100000 small letters")
if not WORD.match(p) or not 1 <= len(p) <= 100000:
    fail("line 2 must be 1 to 100000 small letters")
if not INT.match(lines[2]):
    fail("line 3 must hold 1 integer r")
r = int(lines[2])
if not 1 <= r <= len(s):
    fail(f"r = {r} is outside 1..|s| = {len(s)}")
toks = lines[3].split()
if len(toks) != r or not all(INT.match(t) for t in toks):
    fail(f"line 4 must hold {r} integers")
seen = set()
for t in toks:
    v = int(t)
    if not 1 <= v <= len(s):
        fail(f"wipe position {v} is outside 1..{len(s)}")
    if v in seen:
        fail(f"wipe position {v} appears twice")
    seen.add(v)
