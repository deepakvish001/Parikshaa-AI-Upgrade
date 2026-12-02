import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line must be q, a positive integer")
q = int(lines[0])
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
if len(lines) != 2 * q + 1:
    fail(f"expected {2 * q} words after q, got {len(lines) - 1}")
tot_s = tot_t = 0
for i in range(q):
    for k, w in ((0, lines[1 + 2 * i]), (1, lines[2 + 2 * i])):
        if not re.fullmatch(r"[a-z]+", w):
            fail(f"case {i + 1}: {w[:20]!r} is not a non-empty word of letters a..z")
        if len(w) > 200000:
            fail(f"case {i + 1}: a word of length {len(w)} is too long")
        if k == 0:
            tot_s += len(w)
        else:
            tot_t += len(w)
if tot_s > 200000 or tot_t > 200000:
    fail(f"total lengths {tot_s} and {tot_t} must both be at most 200000")
