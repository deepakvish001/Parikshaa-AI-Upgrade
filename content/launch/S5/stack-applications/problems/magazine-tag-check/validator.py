import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
total = 0
TAG = re.compile(r"</?[a-z]{1,8}>")
for q in range(t):
    m = int(lines[1 + 2 * q])
    toks = lines[2 + 2 * q].split(" ")
    if not 1 <= m <= 50000 or len(toks) != m:
        fail(f"list {q + 1}: m = {m} does not match {len(toks)} tokens")
    for x in toks:
        if not TAG.fullmatch(x):
            fail(f"list {q + 1}: bad token {x!r}")
    total += m
if total > 50000:
    fail(f"total tokens {total} > 50000")
