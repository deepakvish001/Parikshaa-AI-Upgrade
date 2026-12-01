import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


WORD = re.compile(r"[a-z]{1,8}")
INT = re.compile(r"-?[1-9]\d*|0")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 3 or not all(re.fullmatch(r"[1-9]\d*", x) for x in head):
    fail(f"line 1 must be 'n q k', got {lines[0]!r}")
n, q, k = map(int, head)
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
if not 1 <= q <= 30000:
    fail(f"q = {q} is outside 1..30000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if len(lines) != 1 + n + q:
    fail(f"expected {1 + n + q} lines, got {len(lines)}")
seen = set()
for i in range(1, n + 1):
    t = lines[i].split(" ")
    if len(t) != 2 or not WORD.fullmatch(t[0]) or not INT.fullmatch(t[1]):
        fail(f"line {i + 1}: {lines[i]!r} is not 'word points'")
    v = int(t[1])
    if v == 0 or not -10**6 <= v <= 10**6:
        fail(f"line {i + 1}: points {v} must be non-zero and within -10^6..10^6")
    if t[0] in seen:
        fail(f"line {i + 1}: the word {t[0]} appears 2 times in the dictionary")
    seen.add(t[0])
for i in range(n + 1, n + q + 1):
    if not WORD.fullmatch(lines[i]):
        fail(f"line {i + 1}: {lines[i]!r} is not a word of 1 to 8 letters a-z")
