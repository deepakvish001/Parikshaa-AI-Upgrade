import sys


def fail(reason):
    print(reason)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
best = int(open(sys.argv[2]).read().split()[0])
out = open(sys.argv[3]).read().split()
n, m = int(data[0]), int(data[1])
if not out or not out[0].isdigit() or len(out[0]) > 6:
    fail("the first value must be the number of passes")
k = int(out[0])
if len(out) != 1 + 2 * k:
    fail("wrong number of strings")
if k > best:
    fail("more passes than needed")
made = [0] * n
for t in range(k):
    rows, cols = out[1 + 2 * t], out[2 + 2 * t]
    if len(rows) != n or len(cols) != m or set(rows) - {"0", "1"} or set(cols) - {"0", "1"}:
        fail("a pass string has the wrong length or characters")
    value = int(cols, 2)
    for i in range(n):
        if rows[i] == "1":
            made[i] ^= value
if made != [int(s, 2) for s in data[2:2 + n]]:
    fail("the passes do not give the target")
if k < best:
    fail("fewer passes than the reference found, check the reference")
