import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
for line_no, count, what in ((1, n, "order"), (2, m, "menu code")):
    parts = lines[line_no].split(" ")
    if len(parts) != count:
        fail(f"expected {count} values on line {line_no + 1}, got {len(parts)}")
    for i, t in enumerate(parts):
        if not re.fullmatch(r"[1-9][0-9]*", t) or int(t) > 10**9:
            fail(f"{what} {i + 1}: {t!r} is not an integer in 1..10^9")
menu = lines[2].split(" ")
if len(set(menu)) != m:
    fail("the menu codes are not distinct")
