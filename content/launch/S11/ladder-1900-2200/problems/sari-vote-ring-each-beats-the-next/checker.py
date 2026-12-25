import sys


def fail(msg):
    print(msg)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
n = int(data[0])
beat = data[1:n + 1]
expected = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
if out == ["-1"]:
    if expected != ["-1"]:
        fail("a ring exists")
    sys.exit(0)
if len(out) != n:
    fail("wrong number of values")
try:
    ring = [int(x) for x in out]
except ValueError:
    fail("not a number")
if sorted(ring) != list(range(1, n + 1)):
    fail("not every sari once")
for i in range(n):
    if beat[ring[i - 1] - 1][ring[i] - 1] != "1":
        fail("a sari did not beat its neighbour")
if expected == ["-1"]:
    fail("valid ring although the reference says -1: checker error")
