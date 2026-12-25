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
    a, b = rest[0], rest[1]
    near = {v: [] for v in par}
    for v in par:
        if par[v]:
            near[v].append(par[v])
            near[par[v]].append(v)
    far = {a: 0}
    queue = [a]
    for v in queue:
        for w in near[v]:
            if w not in far:
                far[w] = far[v] + 1
                queue.append(w)
    print(far[b])


main()
