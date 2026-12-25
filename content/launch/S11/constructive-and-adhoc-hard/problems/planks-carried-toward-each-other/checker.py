import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = list(map(int, open(sys.argv[1]).read().split()))
exp = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
at, x, o = 1, 0, 0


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
    c = inp[at + 1:at + 1 + n]
    e = inp[at + 1 + n:at + 1 + 2 * n]
    at += 1 + 2 * n
    if exp[x] == "-1":
        best = None
        x += 1
    else:
        best = int(exp[x])
        x += 2 + 3 * int(exp[x + 1])
    m = number()
    if m == -1:
        if best is not None:
            fail(f"case {q + 1}: printed -1 but the counts can be reached")
        continue
    g = number()
    if m < 0 or not 0 <= g <= 200000:
        fail(f"case {q + 1}: bad move count or too many lines")
    count = [0] + c
    moves = 0
    for _ in range(g):
        p, r, h = number(), number(), number()
        if not (1 <= p < r <= n) or h < 1 or r - p <= 2 * h - 2 or not count[p] or not count[r]:
            fail(f"case {q + 1}: bad line {p} {r} {h}")
        count[p] -= 1
        count[r] -= 1
        count[p + h] += 1
        count[r - h] += 1
        moves += h
    if moves != m:
        fail(f"case {q + 1}: the lines hold {moves} moves, not {m}")
    if count[1:] != e:
        fail(f"case {q + 1}: the counts are not the wanted ones")
    if best is None:
        fail(f"case {q + 1}: a valid plan where the reference says -1")
    if m != best:
        fail(f"case {q + 1}: {m} moves, the reference has {best}")
if o != len(out):
    fail("extra output")
