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
    a, b, c = rest
    total, house = min((apart(par, v, a) + apart(par, v, b) + apart(par, v, c), v) for v in par)
    print(house, total)


main()
