import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = [l.split() for l in open(sys.argv[2]).read().split("\n") if l.strip()]
out = open(sys.argv[3]).read().split()
at, o = 1, 0
for q in range(inp[0]):
    n, m = inp[at:at + 2]
    a = inp[at + 2:at + 2 + n]
    at += 2 + n
    possible = exp[q][0] != "-1"
    if o >= len(out):
        fail("output ends early")
    if out[o] == "-1":
        if possible:
            fail(f"case {q + 1}: printed -1 but the screws can be set")
        o += 1
        continue
    part = out[o:o + n]
    o += n
    if len(part) != n:
        fail("output ends early")
    try:
        x = [int(v) for v in part]
    except ValueError:
        fail(f"case {q + 1}: not an integer")
    if any(v < 0 or v > 10**15 for v in x):
        fail(f"case {q + 1}: a count is out of range")
    for i in range(n):
        if (a[i] + x[i] + x[i - 1]) % m:
            fail(f"case {q + 1}: screw {i + 1} does not end at 0")
    if not possible:
        fail(f"case {q + 1}: a valid answer where the reference says -1")
    best = sum(map(int, exp[q]))
    if sum(x) != best:
        fail(f"case {q + 1}: {sum(x)} turns, the reference has {best}")
if o != len(out):
    fail("extra output")
