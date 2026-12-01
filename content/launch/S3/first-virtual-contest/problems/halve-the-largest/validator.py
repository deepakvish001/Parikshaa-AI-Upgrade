import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines for t = {t}, got {len(lines)}")
sum_n = sum_k = 0
for c in range(t):
    head = lines[1 + 2 * c].split(" ")
    if len(head) != 2 or not all(POS.fullmatch(x) for x in head):
        fail(f"test {c + 1}: {lines[1 + 2 * c]!r} is not 'n k'")
    n, k = int(head[0]), int(head[1])
    if not 1 <= n <= 10**5:
        fail(f"test {c + 1}: n = {n} is outside 1..10^5")
    if not 1 <= k <= 10**5:
        fail(f"test {c + 1}: k = {k} is outside 1..10^5")
    sum_n += n
    sum_k += k
    if sum_n > 10**5:
        fail(f"the sum of n passes 10^5 at test {c + 1}")
    if sum_k > 10**5:
        fail(f"the sum of k passes 10^5 at test {c + 1}")
    nums = lines[2 + 2 * c].split(" ")
    if len(nums) != n:
        fail(f"test {c + 1}: expected {n} prices, got {len(nums)}")
    for i, x in enumerate(nums):
        if not POS.fullmatch(x) or int(x) > 10**9:
            fail(f"test {c + 1}: price {i + 1} = {x!r} is not in 1..10^9")
