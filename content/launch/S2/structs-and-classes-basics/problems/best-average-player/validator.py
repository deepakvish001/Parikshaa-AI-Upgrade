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
n = int(lines[0])
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
count = 0
for i in range(1, n + 1):
    parts = lines[i].split(" ")
    if len(parts) < 3:
        fail(f"line {i + 1}: expected a name, k and k scores")
    if not re.fullmatch(r"[A-Za-z]{1,20}", parts[0]):
        fail(f"line {i + 1}: name {parts[0]!r} must be 1..20 letters")
    if not re.fullmatch(r"\d+", parts[1]):
        fail(f"line {i + 1}: k must be a positive integer")
    k = int(parts[1])
    if k < 1:
        fail(f"line {i + 1}: k must be at least 1")
    if len(parts) != 2 + k:
        fail(f"line {i + 1}: expected {k} scores, got {len(parts) - 2}")
    for p in parts[2:]:
        if not re.fullmatch(r"\d+", p) or not 0 <= int(p) <= 10**6:
            fail(f"line {i + 1}: score {p!r} must be an integer in 0..10^6")
    count += k
if count > 100000:
    fail(f"{count} scores in all, more than 100000")
