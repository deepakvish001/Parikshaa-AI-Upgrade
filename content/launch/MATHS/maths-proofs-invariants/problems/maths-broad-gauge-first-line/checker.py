import sys


def fail(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
n = int(data[0])
rows = data[1:]
out = open(sys.argv[3]).read().split()
if len(out) != n:
    fail("expected n station numbers")
try:
    order = [int(x) for x in out]
except ValueError:
    fail("not a number")
if sorted(order) != list(range(1, n + 1)):
    fail("every station must appear exactly once")
metre = False
for a, b in zip(order, order[1:]):
    if rows[max(a, b) - 2][min(a, b) - 1] == "M":
        metre = True
    elif metre:
        fail(f"a B track from {a} to {b} comes after an M track")
