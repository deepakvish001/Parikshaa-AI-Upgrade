import sys

# kids[u] holds the ids of the alive children of u. Closing v: take v out of its parent's set (a
# set we are not walking), then walk v's subtree with our own stack. For each record u we first
# copy its children onto the stack, and only then empty kids[u] in 1 call. So no set is ever
# changed while a loop walks over it, and no recursion can run out of stack on a long chain.
# Every record is closed at most once, so all orders together cost O(n) set work.
kids = []
alive = []
par = []
alive_count = 0
out = []


def close(v):
    global alive_count
    if not alive[v]:
        return 0
    if par[v] != 0:
        kids[par[v]].discard(v)
    removed = 0
    stack = [v]
    while stack:
        u = stack.pop()
        alive[u] = False
        removed += 1
        stack.extend(sorted(kids[u], reverse=True))
        kids[u].clear()                                                             # viz: close
    alive_count -= removed
    return removed


def main():
    global kids, alive, par, alive_count
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    par = [0] + [int(x) for x in data[2:2 + n]]
    kids = [set() for _ in range(n + 1)]
    for i in range(1, n + 1):
        if par[i] != 0:
            kids[par[i]].add(i)
    alive = [True] * (n + 1)
    alive_count = n
    p = 2 + n
    for _ in range(m):
        t = int(data[p])
        if t == 2:
            res = alive_count
            p += 1
        else:
            v = int(data[p + 1])
            p += 2
            res = close(v) if t == 1 else len(kids[v])
        out.append(str(res))                                                        # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
