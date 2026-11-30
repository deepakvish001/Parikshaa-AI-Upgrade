import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
s = lines[0]
if not 1 <= len(s) <= 100000:
    fail(f"length {len(s)} is outside 1..100000")
if not all(("a" <= ch <= "z") or ("A" <= ch <= "Z") for ch in s):
    fail("the word must have only English letters")
q = int(lines[1])
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
parts = lines[2].split(" ")
if len(parts) != q:
    fail(f"expected {q} queries, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 1 <= v <= 10**9:
        fail(f"query {v} is outside 1..10^9")
