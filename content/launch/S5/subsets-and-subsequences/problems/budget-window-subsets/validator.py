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
if not 1 <= t <= 5:
    fail(f"t = {t} is outside 1..5")
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
work = 0
for q in range(t):
    head = lines[1 + 2 * q].split(" ")
    if len(head) != 3:
        fail(f"test {q + 1}: expected 'n L R'")
    n, low, high = map(int, head)
    if not 1 <= n <= 20:
        fail(f"test {q + 1}: n = {n} is outside 1..20")
    if not 0 <= low <= high <= 2 * 10**10:
        fail(f"test {q + 1}: need 0 <= L <= R <= 2 * 10^10, got L = {low}, R = {high}")
    parts = lines[2 + 2 * q].split(" ")
    if len(parts) != n:
        fail(f"test {q + 1}: expected {n} prices, got {len(parts)}")
    for p in parts:
        if not 1 <= int(p) <= 10**9:
            fail(f"test {q + 1}: price {p} is outside 1..10^9")
    work += 2**n
if work > 2**21:
    fail(f"the sum of 2^n is {work}, more than 2^21")
