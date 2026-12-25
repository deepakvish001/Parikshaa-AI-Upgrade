import sys


def load():
    data = [int(x) for x in sys.stdin.read().split()]
    m = data[0]
    a = data[1:m + 1]
    par = {a[0]: 0}
    owners = [a[0]]
    at = 1
    for v in owners:
        for x in a[at:at + 2]:
            if x != -1:
                par[x] = v
                owners.append(x)
        at += 2
    return par, data[m + 1:]


def chain(par, v):
    out = []
    while v:
        out.append(v)
        v = par[v]
    return out


def apart(par, a, b):
    return len(set(chain(par, a)) ^ set(chain(par, b)))


def main():
    par, rest = load()
    s, k = rest[0], rest[1]
    wanted = rest[2:2 + k]
    bit = {v: 1 << i for i, v in enumerate(wanted)}
    near = {v: [] for v in par}
    for v in par:
        if par[v]:
            near[v].append(par[v])
            near[par[v]].append(v)
    full = (1 << k) - 1
    start = (s, bit.get(s, 0))
    far = {start: 0}
    queue = [start]
    for at, mask in queue:
        if mask == full:
            print(far[(at, mask)])
            return
        for w in near[at]:
            state = (w, mask | bit.get(w, 0))
            if state not in far:
                far[state] = far[(at, mask)] + 1
                queue.append(state)


main()
