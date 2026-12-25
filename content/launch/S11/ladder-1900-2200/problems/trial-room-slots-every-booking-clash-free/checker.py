import sys


def fail(msg):
    print(msg)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, d = data[0], data[1]
m = n * d
out = open(sys.argv[3]).read().split()
if len(out) != m:
    fail("wrong number of values")
seen = set()
for i in range(m):
    try:
        s = int(out[i])
    except ValueError:
        fail("not a number")
    if not 1 <= s <= d:
        fail("slot out of range")
    a, c = data[2 + 2 * i], data[3 + 2 * i]
    if (0, a, s) in seen or (1, c, s) in seen:
        fail("clash")
    seen.add((0, a, s))
    seen.add((1, c, s))
