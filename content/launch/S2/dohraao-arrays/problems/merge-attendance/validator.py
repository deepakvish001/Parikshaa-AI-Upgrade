import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = re.fullmatch(r"([1-9][0-9]*) ([1-9][0-9]*)", lines[0])
if not head:
    fail("line 1: expected 'n m'")
n, m = int(head.group(1)), int(head.group(2))
if not 1 <= n <= 50000 or not 1 <= m <= 50000:
    fail(f"n = {n}, m = {m}: both must be in 1..5 * 10^4")
for ln, size in [(1, n), (2, m)]:
    parts = lines[ln].split(" ")
    if len(parts) != size or not all(re.fullmatch(r"[1-9][0-9]*", p) for p in parts):
        fail(f"line {ln + 1}: expected {size} positive integers with single spaces")
    vals = [int(p) for p in parts]
    if any(v > 10**9 for v in vals):
        fail(f"line {ln + 1}: a roll number is above 10^9")
    if any(vals[k] >= vals[k + 1] for k in range(size - 1)):
        fail(f"line {ln + 1}: the list must be strictly increasing")
