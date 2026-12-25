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
    found = sorted(v for v in par if s not in chain(par, v) and apart(par, s, v) == k)
    print(*(found or [-1]))


main()
