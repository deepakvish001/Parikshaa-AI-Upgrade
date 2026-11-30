import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def number(t, what, lo, hi):
    if not re.fullmatch(r"0|[1-9]\d*", t) or not lo <= int(t) <= hi:
        fail(f"{what}: {t!r} is outside {lo}..{hi}")
    return int(t)


lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
q = number(lines[0].strip(), "q", 1, 100000)
if len(lines) != q + 1:
    fail(f"expected {q} sheet lines, got {len(lines) - 1}")
total = 0
for j in range(1, q + 1):
    parts = lines[j].split()
    if not parts:
        fail(f"sheet {j}: the line is empty; it must start with k")
    k = number(parts[0], f"sheet {j}: k", 0, 100000)
    if len(parts) != 1 + k:
        fail(f"sheet {j}: k = {k} but {len(parts) - 1} readings follow")
    for i in range(k):
        number(parts[1 + i], f"sheet {j}, reading {i + 1}", 0, 10**9)
    total += k
if total > 100000:
    fail(f"the sheets have {total} readings in all, more than 100000")
