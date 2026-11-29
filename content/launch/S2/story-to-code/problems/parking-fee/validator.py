import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def minutes(t, where):
    if not re.fullmatch(r"\d\d:\d\d", t):
        fail(f"{where}: {t!r} is not HH:MM")
    h, m = int(t[:2]), int(t[3:])
    if h > 23 or m > 59:
        fail(f"{where}: {t} is not a time of day")
    return h * 60 + m


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
rows = []
for k in (1, 2):
    if lines[k] != " ".join(lines[k].split()):
        fail(f"line {k + 1}: times must be separated by single spaces")
    parts = lines[k].split()
    if len(parts) != n:
        fail(f"line {k + 1}: expected {n} times, got {len(parts)}")
    rows.append([minutes(p, f"line {k + 1}") for p in parts])
for i in range(n):
    if rows[1][i] < rows[0][i]:
        fail(f"car {i + 1} leaves before it comes in")
