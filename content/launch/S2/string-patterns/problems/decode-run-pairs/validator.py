import re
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
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
chars = 0
for q in range(1, t + 1):
    parts = lines[q].split(" ")
    if len(parts) != 2:
        fail(f"line {q + 1}: expected a code and k with one space between")
    s, ks = parts
    if not re.fullmatch(r"(?:[a-z][1-9][0-9]*)+", s):
        fail(f"line {q + 1}: the code must be pairs of a small letter and a number with no leading zero")
    nums = [int(x) for x in re.findall(r"[0-9]+", s)]
    if len(nums) > 100000:
        fail(f"line {q + 1}: {len(nums)} pairs > 100000")
    if any(x > 10 ** 9 for x in nums):
        fail(f"line {q + 1}: a number is bigger than 10^9")
    if not re.fullmatch(r"[1-9][0-9]*", ks):
        fail(f"line {q + 1}: k must be a positive integer")
    k = int(ks)
    if k > sum(nums):
        fail(f"line {q + 1}: k = {k} is bigger than the total length {sum(nums)}")
    chars += len(s)
if chars > 800000:
    fail(f"all codes together have {chars} characters > 800000")
