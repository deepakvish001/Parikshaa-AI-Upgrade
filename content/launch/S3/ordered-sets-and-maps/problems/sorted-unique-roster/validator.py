import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing q")
if not re.fullmatch(r"[1-9]\d*", data[0]):
    fail(f"q: {data[0]!r} is not a positive integer")
q = int(data[0])
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
NAME = re.compile(r"[a-z]{1,10}")
roster = set()
printed = 0
shows = 0
pos = 1
for k in range(q):
    if pos >= len(data):
        fail(f"operation {k + 1} is missing")
    op = data[pos]
    pos += 1
    if op == "show":
        shows += 1
        printed += len(roster)
        continue
    if op not in ("add", "drop"):
        fail(f"operation {k + 1}: {op!r} is not add, drop or show")
    if pos >= len(data):
        fail(f"operation {k + 1}: name missing")
    name = data[pos]
    pos += 1
    if not NAME.fullmatch(name):
        fail(f"operation {k + 1}: name {name!r} is not 1..10 lowercase letters")
    if op == "add":
        roster.add(name)
    else:
        roster.discard(name)
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
if shows == 0:
    fail("there is no show operation")
if printed > 50000:
    fail(f"the shows print {printed} names in total, more than 50000")
