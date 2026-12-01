import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing r")
r = int(data[0])
if not 1 <= r <= 100000:
    fail(f"r = {r} is outside 1..100000")
pos = 1
total = 0
for i in range(r):
    if pos >= len(data):
        fail(f"row {i + 1}: missing its length")
    length = int(data[pos])
    pos += 1
    if not 1 <= length <= 100000:
        fail(f"row {i + 1}: length {length} is outside 1..100000")
    total += length
    if total > 100000:
        fail(f"more than 100000 cells in all (reached {total} at row {i + 1})")
    if pos + length > len(data):
        fail(f"row {i + 1}: expected {length} values")
    for j in range(length):
        v = int(data[pos + j])
        if not 1 <= v <= 1000000:
            fail(f"row {i + 1}, item {j + 1}: {v} is outside 1..10^6")
    pos += length
if pos != len(data):
    fail(f"expected {pos} numbers, got {len(data)}")
