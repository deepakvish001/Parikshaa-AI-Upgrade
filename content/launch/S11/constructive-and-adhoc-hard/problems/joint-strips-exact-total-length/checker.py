import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
e = o = 0
for q in range(inp[0]):
    n, S = inp[1 + 2 * q:3 + 2 * q]
    possible = exp[e] != "-1"
    e += n if possible else 1
    if o >= len(out):
        fail("output ends early")
    if out[o] == "-1":
        if possible:
            fail(f"case {q + 1}: printed -1 but an order exists")
        o += 1
        continue
    part = out[o:o + n]
    o += n
    if len(part) != n:
        fail("output ends early")
    try:
        row = [int(x) for x in part]
    except ValueError:
        fail(f"case {q + 1}: not an integer")
    if sorted(row) != list(range(1, n + 1)):
        fail(f"case {q + 1}: not every panel exactly once")
    total = sum(map(min, row, row[1:]))
    if total != S:
        fail(f"case {q + 1}: the strips add up to {total}, not {S}")
    if not possible:
        fail(f"case {q + 1}: a valid order where the reference says -1")
if o != len(out):
    fail("extra output")
