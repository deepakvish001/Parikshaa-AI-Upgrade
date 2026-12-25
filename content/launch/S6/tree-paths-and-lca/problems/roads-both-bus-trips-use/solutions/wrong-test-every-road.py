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


def on_way(par, v, x, y):
    return apart(par, x, v) + apart(par, v, y) == apart(par, x, y)


def main():
    par, rest = load()
    a, b, c, d = rest
    total = 0
    for v in par:
        p = par[v]
        if p and all(on_way(par, z, a, b) and on_way(par, z, c, d) for z in (v, p)):
            total += 1
    print(total)


main()
