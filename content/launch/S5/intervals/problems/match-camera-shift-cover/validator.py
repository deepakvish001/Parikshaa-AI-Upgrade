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
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
pos = 1
total = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"case {case + 1}: missing 'n T' line")
    head = lines[pos].split()
    if len(head) != 2:
        fail(f"line {pos + 1}: expected 'n T'")
    n, T = int(head[0]), int(head[1])
    if not 1 <= n <= 5 * 10**4:
        fail(f"line {pos + 1}: n = {n} is outside 1..5 * 10^4")
    if not 1 <= T <= 10**6:
        fail(f"line {pos + 1}: T = {T} is outside 1..10^6")
    total += n
    if total > 5 * 10**4:
        fail("the sum of n is over 5 * 10^4")
    pos += 1
    for k in range(n):
        if pos >= len(lines):
            fail(f"case {case + 1}: missing shifts")
        p = lines[pos].split()
        if len(p) != 2:
            fail(f"line {pos + 1}: expected 'l r'")
        l, r = int(p[0]), int(p[1])
        if not 0 <= l < r <= 10**6:
            fail(f"line {pos + 1}: need 0 <= l < r <= 10^6, got {l} {r}")
        pos += 1
if pos != len(lines):
    fail(f"expected {pos} lines, got {len(lines)}")
