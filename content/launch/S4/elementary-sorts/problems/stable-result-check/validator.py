import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line is not a positive integer n")
n = int(lines[0])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
if len(lines) != n + 2:
    fail(f"expected {n + 2} lines, got {len(lines)}")
for i in range(1, n + 1):
    m = re.fullmatch(r"([1-9][0-9]*) ([a-z]{1,10})", lines[i])
    if not m:
        fail(f"record {i}: {lines[i]!r} is not 'key name'")
    if int(m.group(1)) > 10**9:
        fail(f"record {i}: key {m.group(1)} is outside 1..10^9")
parts = lines[n + 1].split(" ")
if len(parts) != n or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in parts):
    fail(f"the last line must have {n} positive integers")
if sorted(int(t) for t in parts) != list(range(1, n + 1)):
    fail("the claimed order is not a permutation of 1..n")
