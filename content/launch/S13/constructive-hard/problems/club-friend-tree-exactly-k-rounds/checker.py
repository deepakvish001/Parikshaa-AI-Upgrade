import sys


def no(why):
    print(why)
    sys.exit(1)


ks = [int(x) for x in open(sys.argv[1]).read().split()][1:]
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
at = 0
for case, k in enumerate(ks, 1):
    if at >= len(out):
        no(f"tree {case} is missing")
    n = out[at]
    if not 1 <= n <= 110:
        no(f"tree {case}: the number of members is not from 1 to 110")
    pairs = out[at + 1:at + 2 * n - 1]
    at += 2 * n - 1
    if len(pairs) != 2 * n - 2:
        no(f"tree {case}: the friend pairs are not complete")
    adj = [[] for _ in range(n + 1)]
    for i in range(0, 2 * n - 2, 2):
        u, v = pairs[i], pairs[i + 1]
        if not (1 <= u <= n and 1 <= v <= n):
            no(f"tree {case}: a member number is out of range")
        adj[u].append(v)
        adj[v].append(u)
    up = {1: 0}
    order = [1]
    for v in order:
        for u in adj[v]:
            if u not in up:
                up[u] = v
                order.append(u)
    if len(order) != n:
        no(f"tree {case}: the friendships are not a tree")
    # idle: rounds below v where v does not play; busy: rounds where v plays with a child
    idle = [1] * (n + 1)
    busy = [0] * (n + 1)
    for v in reversed(order[1:]):
        p = up[v]
        busy[p] = busy[p] * (idle[v] + busy[v]) + idle[p] * idle[v]
        idle[p] *= idle[v] + busy[v]
    if idle[1] + busy[1] != k:
        no(f"tree {case} has {idle[1] + busy[1]} rounds, not {k}")
if at != len(out):
    no("there is more output than trees")
