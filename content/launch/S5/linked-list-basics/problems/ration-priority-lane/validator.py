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
at = 1
total = 0
for d in range(t):
    if at >= len(lines):
        fail(f"day {d + 1}: missing q")
    q = int(lines[at])
    at += 1
    if not 1 <= q <= 50000:
        fail(f"day {d + 1}: q = {q} is outside 1..50000")
    total += q
    if at + q > len(lines):
        fail(f"day {d + 1}: expected {q} operations")
    for k in range(q):
        parts = lines[at + k].split(" ")
        if parts == ["serve"]:
            continue
        if len(parts) != 2 or parts[0] not in ("join", "vip"):
            fail(f"day {d + 1}, operation {k + 1}: bad line {lines[at + k]!r}")
        v = int(parts[1])
        if not 1 <= v <= 99999:
            fail(f"day {d + 1}, operation {k + 1}: card {v} is outside 1..99999")
    at += q
if at != len(lines):
    fail("extra lines after the last day")
if total > 50000:
    fail(f"the sum of q is {total} > 50000")
