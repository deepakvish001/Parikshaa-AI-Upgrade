import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def clean(line, k):
    if line != line.strip() or "  " in line:
        fail(f"line {k}: numbers must be separated by single spaces")
    return line.split()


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
for c in range(t):
    head = clean(lines[1 + 2 * c], 2 + 2 * c)
    if len(head) != 2:
        fail(f"line {2 + 2 * c}: expected n and p")
    n, p = int(head[0]), int(head[1])
    if not 1 <= n <= 100000:
        fail(f"test case {c + 1}: n = {n} is outside 1..100000")
    if not 0 <= p <= 100:
        fail(f"test case {c + 1}: p = {p} is outside 0..100")
    total += n
    marks = clean(lines[2 + 2 * c], 3 + 2 * c)
    if len(marks) != n:
        fail(f"test case {c + 1}: expected {n} marks, got {len(marks)}")
    for m in marks:
        v = int(m)
        if not 0 <= v <= 100:
            fail(f"test case {c + 1}: mark {v} is outside 0..100")
if total > 100000:
    fail(f"sum of n is {total}, more than 100000")
