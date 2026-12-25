import sys


def fail(msg):
    print(msg)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, m = data[0], data[1]
saris = [tuple(data[2 + 3 * i:5 + 3 * i]) for i in range(m)]
expected = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
if out == ["-1"]:
    if expected != ["-1"]:
        fail("a ring exists")
    sys.exit(0)
if len(out) != m:
    fail("wrong number of values")
try:
    order = [int(x) for x in out]
except ValueError:
    fail("not a number")
if sorted(order) != list(range(1, m + 1)):
    fail("not every sari once")
ring = [saris[i - 1] for i in order]
for i in range(m):
    if ring[i - 1][2] == ring[i][2]:
        fail("two neighbours of one fabric")


def closes(start):
    at = start
    for a, b, _ in ring:
        if at == a:
            at = b
        elif at == b:
            at = a
        else:
            return False
    return at == start


if not (closes(ring[0][0]) or closes(ring[0][1])):
    fail("touching borders differ")
if expected == ["-1"]:
    fail("valid ring although the reference says -1: checker error")
