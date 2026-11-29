import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def numbers(line, count, lo, hi, where):
    if line != line.strip() or "  " in line:
        fail(f"{where}: numbers must be separated by single spaces")
    parts = line.split(" ")
    if len(parts) != count:
        fail(f"{where}: expected {count} numbers, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not lo <= v <= hi:
            fail(f"{where}: {v} is outside {lo}..{hi}")


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
first = lines[0].split(" ")
if len(first) != 2:
    fail("line 1: expected n and q")
n, q = int(first[0]), int(first[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 50:
    fail(f"q = {q} is outside 1..50")
numbers(lines[1], n, 0, 1000000, "line 2")
numbers(lines[2], q, 1, n, "line 3")
