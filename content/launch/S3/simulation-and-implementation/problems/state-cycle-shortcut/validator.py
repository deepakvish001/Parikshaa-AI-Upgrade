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
        return [int(v) for v in lines[i].split()]
    except ValueError:
        fail(f"line {i + 1}: {what} must be integers")


head = ints(0, "T")
if len(head) != 1:
    fail(f"line 1: expected 1 number, got {len(head)}")
T = head[0]
if not 1 <= T <= 100:
    fail(f"T = {T} is outside 1..100")
if len(lines) != 1 + 2 * T:
    fail(f"expected {1 + 2 * T} lines, got {len(lines)}")
total_all = 0
for tc in range(T):
    row = ints(1 + 2 * tc, "n and k")
    if len(row) != 2:
        fail(f"line {2 + 2 * tc}: expected 2 numbers, got {len(row)}")
    n, k = row
    if not 1 <= n <= 3000:
        fail(f"line {2 + 2 * tc}: n = {n} is outside 1..3000")
    if not 0 <= k <= 10**18:
        fail(f"line {2 + 2 * tc}: k = {k} is outside 0..10^18")
    a = ints(2 + 2 * tc, "tray sizes")
    if len(a) != n:
        fail(f"line {3 + 2 * tc}: expected {n} numbers, got {len(a)}")
    if any(not 1 <= v <= 3000 for v in a):
        fail(f"line {3 + 2 * tc}: every tray size must be in 1..3000")
    if sum(a) > 3000:
        fail(f"line {3 + 2 * tc}: {sum(a)} laddoos in all, more than 3000")
    total_all += sum(a)
if total_all > 30000:
    fail(f"{total_all} laddoos over all test cases, more than 30000")
