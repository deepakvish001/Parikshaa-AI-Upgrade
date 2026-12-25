import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
at, e, o = 1, 0, 0


def number():
    global o
    if o >= len(out):
        fail("output ends early")
    o += 1
    try:
        return int(out[o - 1])
    except ValueError:
        fail("not an integer")


for q in range(inp[0]):
    n = inp[at]
    a = inp[at + 1:at + 1 + n]
    at += 1 + n
    if exp[e] == "-1":
        best = None
        e += 1
    else:
        best = int(exp[e])
        e += 2 + 3 * int(exp[e + 1])
    m = number()
    if m == -1:
        if best is not None:
            fail(f"case {q + 1}: printed -1 but the boards can be made equal")
        continue
    g = number()
    if m < 0 or g < 0 or g > 6 * n:
        fail(f"case {q + 1}: bad job count or too many lines")
    length = a[:]
    jobs = 0
    for _ in range(g):
        i, j, k = number(), number(), number()
        if not (1 <= i <= n and 1 <= j <= n) or i == j or not 1 <= k <= 10**16:
            fail(f"case {q + 1}: bad line {i} {j} {k}")
        length[i - 1] += k
        length[j - 1] += 2 * k
        jobs += k
    if jobs != m:
        fail(f"case {q + 1}: the lines hold {jobs} jobs, not {m}")
    if len(set(length)) != 1:
        fail(f"case {q + 1}: the boards are not equal")
    if best is None:
        fail(f"case {q + 1}: a valid plan where the reference says -1")
    if m != best:
        fail(f"case {q + 1}: {m} jobs, the reference has {best}")
if o != len(out):
    fail("extra output")
