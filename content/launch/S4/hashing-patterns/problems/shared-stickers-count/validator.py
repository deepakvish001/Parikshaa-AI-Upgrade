import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def ids(line, cnt, who):
    parts = line.split(" ")
    if len(parts) != cnt:
        fail(f"expected {cnt} ids for {who}, got {len(parts)}")
    for i, s in enumerate(parts):
        if not re.fullmatch(r"[1-9][0-9]*", s):
            fail(f"{who} id {i + 1}: {s!r} is not a positive integer")
        if int(s) > 10**9:
            fail(f"{who} id {i + 1}: {s} is above 10^9")


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 100000 or not 1 <= m <= 100000:
    fail(f"n = {n} or m = {m} is outside 1..100000")
ids(lines[1], n, "Riya")
ids(lines[2], m, "Kabir")
