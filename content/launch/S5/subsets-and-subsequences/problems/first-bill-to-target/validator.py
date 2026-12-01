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
if not 1 <= t <= 3:
    fail(f"t = {t} is outside 1..3")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
for q in range(t):
    head = lines[1 + 2 * q].split()
    if len(head) != 2:
        fail(f"test {q + 1}: expected n and k")
    n, k = int(head[0]), int(head[1])
    if not 1 <= n <= 20:
        fail(f"test {q + 1}: n = {n} is outside 1..20")
    if not 1 <= k <= 2 * 10**7:
        fail(f"test {q + 1}: k = {k} is outside 1..2*10^7")
    a = lines[2 + 2 * q].split()
    if len(a) != n:
        fail(f"test {q + 1}: expected {n} values, got {len(a)}")
    for x in a:
        if str(int(x)) != x or not 1 <= int(x) <= 10**6:
            fail(f"test {q + 1}: value {x} is outside 1..10^6")
