import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def number(text, where):
    if not text.isdigit() or (len(text) > 1 and text[0] == "0"):
        fail(f"{where}: {text!r} is not a plain non-negative integer")
    return int(text)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
first = lines[0].split(" ")
if len(first) != 2:
    fail("line 1: expected n and m")
n, m = number(first[0], "line 1"), number(first[1], "line 1")
if n < 1 or m < 1 or n * m > 200000:
    fail(f"n = {n}, m = {m}: need n, m >= 1 and n * m <= 200000")
if len(lines) < n + 2:
    fail("input ends before the queries")
for i in range(1, n + 1):
    parts = lines[i].split(" ")
    if len(parts) != m:
        fail(f"line {i + 1}: expected {m} numbers separated by single spaces")
    for p in parts:
        if number(p, f"line {i + 1}") > 10**9:
            fail(f"line {i + 1}: {p} is above 10^9")
q = number(lines[n + 1], f"line {n + 2}")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != n + 2 + q:
    fail(f"expected {n + 2 + q} lines, got {len(lines)}")
for k in range(n + 2, n + 2 + q):
    parts = lines[k].split(" ")
    if len(parts) != 2 or parts[0] not in ("R", "C"):
        fail(f"line {k + 1}: expected 'R i' or 'C j'")
    idx = number(parts[1], f"line {k + 1}")
    limit = n if parts[0] == "R" else m
    if not 1 <= idx <= limit:
        fail(f"line {k + 1}: index {idx} is outside 1..{limit}")
