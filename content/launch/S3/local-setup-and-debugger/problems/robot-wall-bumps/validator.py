import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
ROW = re.compile(r"[.#S]+")
CMD = re.compile(r"[UDLR]+")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing rows or cols")
if not POS.fullmatch(data[0]) or int(data[0]) > 1000:
    fail(f"rows: {data[0]!r} is outside 1..1000")
if not POS.fullmatch(data[1]) or int(data[1]) > 1000:
    fail(f"cols: {data[1]!r} is outside 1..1000")
rows, cols = int(data[0]), int(data[1])
if len(data) != 2 + rows + 2:
    fail(f"expected {2 + rows + 2} tokens, got {len(data)}")
starts = 0
for i in range(rows):
    row = data[2 + i]
    if len(row) != cols or not ROW.fullmatch(row):
        fail(f"grid row {i + 1} must be {cols} characters of . # S")
    starts += row.count("S")
if starts != 1:
    fail(f"the grid must have exactly 1 S, it has {starts}")
mt = data[2 + rows]
if not POS.fullmatch(mt) or int(mt) > 200000:
    fail(f"m: {mt!r} is outside 1..200000")
cmds = data[3 + rows]
if len(cmds) != int(mt) or not CMD.fullmatch(cmds):
    fail(f"the commands must be {mt} letters from U D L R")
