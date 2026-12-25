import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
at, e, o = 1, 0, 0
for q in range(inp[0]):
    n, m, V = inp[at:at + 3]
    r = inp[at + 3:at + 3 + n]
    c = inp[at + 3 + n:at + 3 + n + m]
    at += 3 + n + m
    possible = exp[e] != "-1"
    e += n * m if possible else 1
    if o >= len(out):
        fail("output ends early")
    if out[o] == "-1":
        if possible:
            fail(f"case {q + 1}: printed -1 but a model exists")
        o += 1
        continue
    flat = out[o:o + n * m]
    o += n * m
    if len(flat) != n * m:
        fail("output ends early")
    try:
        flat = [int(x) for x in flat]
    except ValueError:
        fail(f"case {q + 1}: not an integer")
    if min(flat) < 0:
        fail(f"case {q + 1}: a negative height")
    if sum(flat) != V:
        fail(f"case {q + 1}: the model uses {sum(flat)} blocks, not {V}")
    for i in range(n):
        if max(flat[i * m:(i + 1) * m]) != r[i]:
            fail(f"case {q + 1}: row {i + 1} has the wrong tallest stack")
    for j in range(m):
        if max(flat[j::m]) != c[j]:
            fail(f"case {q + 1}: column {j + 1} has the wrong tallest stack")
    if not possible:
        fail(f"case {q + 1}: a valid model where the reference says -1")
if o != len(out):
    fail("extra output")
