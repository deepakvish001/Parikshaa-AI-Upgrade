import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = open(sys.argv[1]).read().split()
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
e = o = 0
for q in range(int(inp[0])):
    s, S = inp[1 + 2 * q], int(inp[2 + 2 * q])
    n = len(s)
    possible = exp[e] != "-1"
    e += n if possible else 1
    if o >= len(out):
        fail("output ends early")
    if out[o] == "-1":
        if possible:
            fail(f"case {q + 1}: printed -1 but an answer exists")
        o += 1
        continue
    part = out[o:o + n]
    o += n
    if len(part) != n:
        fail("output ends early")
    try:
        p = [int(x) for x in part]
    except ValueError:
        fail(f"case {q + 1}: not an integer")
    if sorted(p) != list(range(1, n + 1)):
        fail(f"case {q + 1}: not every place exactly once")
    for i in range(n):
        if (p[i] <= i + 1) if s[i] == "+" else (p[i] >= i + 1):
            fail(f"case {q + 1}: tile {i + 1} does not move the planned way")
    total = sum(abs(p[i] - i - 1) for i in range(n))
    if total != S:
        fail(f"case {q + 1}: the walk is {total}, not {S}")
    if not possible:
        fail(f"case {q + 1}: a valid answer where the reference says -1")
if o != len(out):
    fail("extra output")
