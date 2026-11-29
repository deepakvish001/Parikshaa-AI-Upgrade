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
t = number(lines[0], "line 1")
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
total = 0
for q in range(t):
    head = lines[1 + 2 * q].split(" ")
    if len(head) != 2:
        fail(f"line {2 + 2 * q}: expected n and d")
    n, d = number(head[0], f"line {2 + 2 * q}"), number(head[1], f"line {2 + 2 * q}")
    if n < 1:
        fail(f"line {2 + 2 * q}: n must be at least 1")
    if d > 2000000:
        fail(f"line {2 + 2 * q}: d = {d} is above 2*10^6")
    total += n
    parts = lines[2 + 2 * q].split(" ")
    if len(parts) != n:
        fail(f"line {3 + 2 * q}: expected {n} depths separated by single spaces")
    for p in parts:
        if number(p, f"line {3 + 2 * q}") > 1000000:
            fail(f"line {3 + 2 * q}: depth {p} is above 10^6")
if total > 200000:
    fail(f"the sum of n is {total}, more than 200000")
