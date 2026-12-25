import sys


def fail(reason):
    print(reason)
    sys.exit(1)


inp = open(sys.argv[1]).read().split()
exp = [l.split() for l in open(sys.argv[2]).read().split("\n") if l.strip()]
out = open(sys.argv[3]).read().split()
at, o = 1, 0


def number():
    global o
    if o >= len(out):
        fail("output ends early")
    o += 1
    try:
        return int(out[o - 1])
    except ValueError:
        fail("not an integer")


for q in range(int(inp[0])):
    n, s, t = int(inp[at]), inp[at + 1], inp[at + 2]
    at += 3
    possible = exp[q][0] != "-1"
    c = number()
    if c == -1:
        if possible:
            fail(f"case {q + 1}: printed -1 but s can become t")
        continue
    if not 0 <= c <= 200000:
        fail(f"case {q + 1}: bad number of picks")
    row = [int(ch) for ch in s]
    for _ in range(c):
        p = number()
        if not 2 <= p <= n - 1 or not row[p - 1]:
            fail(f"case {q + 1}: place {p} may not be picked")
        row[p - 2] ^= 1
        row[p] ^= 1
    if row != [int(ch) for ch in t]:
        fail(f"case {q + 1}: the row does not end as t")
    if not possible:
        fail(f"case {q + 1}: a valid list where the reference says -1")
if o != len(out):
    fail("extra output")
