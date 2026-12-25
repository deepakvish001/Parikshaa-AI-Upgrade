import sys


def coin_codes(n, p, notes):
    # notes holds (1, a, b, r, s) or (2, a, 0, 0, 0). Return one number per note, then the number of ways.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    mul = [1] * (n + 1)
    add = [0] * (n + 1)
    pin = [-1] * (n + 1)

    def find(x):
        a, b = 1, 0
        while parent[x] != x:
            b = (a * add[x] + b) % p
            a = a * mul[x] % p
            x = parent[x]
        return x, a, b

    out = []
    for kind, u, v, r, s in notes:
        if kind == 2:
            root, a, b = find(u)
            out.append(-1 if pin[root] < 0 else (a * pin[root] + b) % p)  # viz: ask
            continue
        ru, au, bu = find(u)
        rv, av, bv = find(v)
        if ru == rv:
            k = (av - r * au) % p
            c = (r * bu + s - bv) % p
            ok = k == 0 and c == 0
            if False:
                x = c * pow(k, p - 2, p) % p
                ok = pin[ru] < 0 or pin[ru] == x
                if ok:
                    pin[ru] = x
            out.append(1 if ok else 0)  # viz: loop
            continue
        back = pow(av, p - 2, p)
        g = back * r * au % p
        h = back * (r * bu + s - bv) % p
        if pin[ru] >= 0 and pin[rv] >= 0 and (g * pin[ru] + h) % p != pin[rv]:
            out.append(0)
            continue
        if size[ru] < size[rv]:
            g = pow(g, p - 2, p)
            h = -h * g % p
            ru, rv = rv, ru
        parent[rv] = ru
        mul[rv] = g
        add[rv] = h
        size[ru] += size[rv]
        if pin[ru] < 0 and pin[rv] >= 0:
            pin[ru] = (pin[rv] - h) * pow(g, p - 2, p) % p
        out.append(1)  # viz: join
    free = sum(1 for i in range(1, n + 1) if parent[i] == i and pin[i] < 0)
    out.append(pow(p, free, 1000000007))
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, p = data[0], data[1], data[2]
    notes = []
    pos = 3
    for _ in range(q):
        if data[pos] == 1:
            notes.append(tuple(data[pos:pos + 5]))
            pos += 5
        else:
            notes.append((2, data[pos + 1], 0, 0, 0))
            pos += 2
    print(*coin_codes(n, p, notes), sep="\n")


main()
