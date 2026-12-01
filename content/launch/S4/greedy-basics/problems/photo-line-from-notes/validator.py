import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing n")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
n = int(data[0])
if not 1 <= n <= 2000:
    fail(f"n = {n} is outside 1..2000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
h = [int(data[1 + 2 * p]) for p in range(n)]
k = [int(data[2 + 2 * p]) for p in range(n)]
for p in range(n):
    if not 1 <= h[p] <= 3000:
        fail(f"h[{p + 1}] = {h[p]} is outside 1..3000")
    if not 0 <= k[p] <= n - 1:
        fail(f"k[{p + 1}] = {k[p]} is outside 0..n-1")
if len(set(zip(h, k))) != n:
    fail("two people have the same (height, count) pair")
# the notes must come from a real line: rebuild it and check every note
order = sorted(range(n), key=lambda p: (-h[p], k[p]))
line = []
for p in order:
    if k[p] > len(line):
        fail(f"person {p + 1}: count {k[p]} is more than the people at least as tall")
    line.insert(k[p], p)
for j, p in enumerate(line):
    front = sum(1 for t in range(j) if h[line[t]] >= h[p])
    if front != k[p]:
        fail(f"person {p + 1}: no line matches the notes")
