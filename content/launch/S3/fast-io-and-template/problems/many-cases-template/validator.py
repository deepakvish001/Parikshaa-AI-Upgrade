import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")


def ints(i, what):
    if i >= len(lines):
        fail(f"line {i + 1}: missing ({what})")
    try:
        return [int(s) for s in lines[i].split()]
    except ValueError:
        fail(f"line {i + 1}: {what} must be integers")


head = ints(0, "t")
if len(head) != 1:
    fail(f"line 1: expected 1 number, got {len(head)}")
t = head[0]
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for case in range(t):
    row = ints(1 + 2 * case, "n")
    if len(row) != 1 or not 1 <= row[0] <= 200000:
        fail(f"garland {case + 1}: n must be 1 number in 1..200000")
    n = row[0]
    total += n
    c = ints(2 + 2 * case, "the kinds")
    if len(c) != n:
        fail(f"garland {case + 1}: expected {n} kinds, got {len(c)}")
    for x in c:
        if not 1 <= x <= 10**6:
            fail(f"garland {case + 1}: kind {x} is outside 1..1000000")
if total > 200000:
    fail(f"the sum of n is {total}, more than 200000")
