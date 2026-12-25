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
    n, k, s = int(inp[at]), int(inp[at + 1]), inp[at + 2]
    at += 3
    best = int(exp[q][0])
    c = number()
    if c == -1:
        if best >= 0:
            fail(f"case {q + 1}: printed -1 but the planks can be turned")
        continue
    if c < 0 or c > n:
        fail(f"case {q + 1}: bad number of turns")
    used = set()
    change = [0] * (n + 1)
    for _ in range(c):
        p = number()
        if not 1 <= p <= n or p in used:
            fail(f"case {q + 1}: bad or repeated place")
        used.add(p)
        lo, hi = p - 1, p - 1 + k
        change[lo] += 1
        change[min(hi, n)] -= 1
        if hi > n:
            change[0] += 1
            change[hi - n] -= 1
    running = 0
    for i in range(n):
        running += change[i]
        if (int(s[i]) + running) % 2:
            fail(f"case {q + 1}: plank {i + 1} stays rough")
    if best < 0:
        fail(f"case {q + 1}: a valid answer where the reference says -1")
    if c != best:
        fail(f"case {q + 1}: {c} turns, the reference has {best}")
if o != len(out):
    fail("extra output")
