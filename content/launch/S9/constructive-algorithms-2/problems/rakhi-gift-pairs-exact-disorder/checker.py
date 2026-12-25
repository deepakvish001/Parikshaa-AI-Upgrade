import sys

words = open(sys.argv[1]).read().split()
expected = [x for x in open(sys.argv[2]).read().split("\n") if x.strip()]
got = [x for x in open(sys.argv[3]).read().split("\n") if x.strip()]


def no(reason):
    print(reason)
    sys.exit(1)


t = int(words[0])
if len(got) != t:
    no("expected one line per case")
for case in range(t):
    n, m, k = (int(x) for x in words[3 * case + 1:3 * case + 4])
    line = got[case].split()
    none = expected[case].split() == ["-1"]
    if line == ["-1"]:
        if not none:
            no("said -1 but an answer exists")
        continue
    if len(line) != n:
        no("wrong number of boxes")
    if not all(x.isdigit() and 1 <= int(x) <= n for x in line):
        no("box number out of range")
    p = [int(x) - 1 for x in line]
    if any(p[p[i]] != i for i in range(n)):
        no("not made of disjoint swaps")
    if sum(1 for i in range(n) if p[i] > i) != m:
        no("wrong number of swaps")
    tree = [0] * (n + 1)
    muddle = 0
    for seen, value in enumerate(p):
        at = value + 1
        below = 0
        while at:
            below += tree[at]
            at &= at - 1
        muddle += seen - below
        at = value + 1
        while at <= n:
            tree[at] += 1
            at += at & -at
    if muddle != k:
        no("wrong muddle")
    if none:
        no("a valid line where the reference found none")
