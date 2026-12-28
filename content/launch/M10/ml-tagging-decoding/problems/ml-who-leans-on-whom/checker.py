import sys


def no(reason):
    print(reason)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
want = open(sys.argv[2]).read().split()
got = open(sys.argv[3]).read().split()
try:
    got = [int(x) for x in got]
except ValueError:
    no("the output must hold whole numbers only")
at, here = 1, 0
for case in range(1, int(data[0]) + 1):
    n = int(data[at])
    at += 1
    score = [data[at + i * (n + 1):at + (i + 1) * (n + 1)] for i in range(n + 1)]
    at += (n + 1) ** 2
    block = got[here:here + n + 1]
    if len(block) != n + 1:
        no("case %d: a total and n heads are needed" % case)
    best = int(want[here])
    here += n + 1
    total, heads = block[0], [0] + block[1:]
    if any(not 0 <= h <= n for h in heads):
        no("case %d: a head is a number from 0 to n" % case)
    if heads[1:].count(0) != 1:
        no("case %d: exactly one word must lean on the root" % case)
    fine = [True] + [False] * n
    for m in range(1, n + 1):
        road, x = set(), m
        while not fine[x]:
            if x in road:
                no("case %d: the heads make a loop" % case)
            road.add(x)
            x = heads[x]
        for x in road:
            fine[x] = True
    arcs = sorted((min(h, m), -max(h, m)) for m, h in enumerate(heads) if m)
    stack = []
    for a, b in arcs:
        b = -b
        while stack and stack[-1] <= a:
            stack.pop()
        if stack and stack[-1] < b:
            no("case %d: two links cross" % case)
        stack.append(b)
    real = sum(int(score[heads[m]][m]) for m in range(1, n + 1))
    if real != total:
        no("case %d: the heads add up to %d, not to the printed total" % (case, real))
    if total < best:
        no("case %d: a better tree exists" % case)
    if total > best:
        no("case %d: better than the reference, please report this" % case)
if here != len(got):
    no("extra output")
