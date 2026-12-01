import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("missing q and k")
head = lines[0].split()
if len(head) != 2 or not all(re.fullmatch(r"[1-9]\d*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
q, k = int(head[0]), int(head[1])
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if not 1 <= k <= 10:
    fail(f"k = {k} is outside 1..10")
if len(lines) != 1 + q:
    fail(f"expected {1 + q} lines, got {len(lines)}")
asks = 0
for i in range(q):
    t = lines[1 + i]
    if t == "?":
        asks += 1
    elif not re.fullmatch(r"[a-z]{1,8}", t):
        fail(f"line {i + 2}: {t!r} is not ? or 1 to 8 lowercase letters")
if asks == 0:
    fail("no ? line")
if asks * k > 50000:
    fail(f"{asks} questions times k = {k} is more than 50000")
