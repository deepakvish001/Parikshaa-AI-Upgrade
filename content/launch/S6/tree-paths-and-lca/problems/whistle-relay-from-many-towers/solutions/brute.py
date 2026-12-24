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
    starts = rest[1:1 + rest[0]]
    near = {v: [] for v in par}
    for v in par:
        if par[v]:
            near[v].append(par[v])
            near[par[v]].append(v)
    out = []
    for s in starts:
        seen, layer, second = {s}, [s], -1
        while layer:
            second += 1
            nxt = []
            for v in layer:
                for w in near[v]:
                    if w not in seen:
                        seen.add(w)
                        nxt.append(w)
            layer = nxt
        out.append(second)
    print(*out)


main()
