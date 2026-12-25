import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
at, e, o = 1, 0, 0
for q in range(inp[0]):
    n = inp[at]
    b = inp[at + 1:at + 1 + n]
    at += 1 + n
    possible = exp[e] != "-1"
    e += n if possible else 1
    if o >= len(out):
        fail("output ends early")
    if out[o] == "-1":
        if possible:
            fail(f"case {q + 1}: printed -1 but a row exists")
        o += 1
        continue
    row = out[o:o + n]
    o += n
    if len(row) != n:
        fail("output ends early")
    try:
        p = [int(x) for x in row]
    except ValueError:
        fail(f"case {q + 1}: not an integer")
    if sorted(p) != list(range(1, n + 1)):
        fail(f"case {q + 1}: not every height exactly once")
    side = [0] + p + [0]
    for i in range(n):
        if max(side[i], side[i + 2]) != b[i]:
            fail(f"case {q + 1}: pillar {i + 1} would be noted as {max(side[i], side[i + 2])}")
    if not possible:
        fail(f"case {q + 1}: a valid row where the reference says -1")
if o != len(out):
    fail("extra output")
