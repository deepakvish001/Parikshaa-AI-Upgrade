import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, L = data[:3]
    bay = data[3:3 + n]
    rest = data[3 + n:]
    lanes = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]
    p = rest[2 * m:]
    here = {1} if p[0] != 1 else set()
    for s in range(n * L + 1):
        if n in here:
            print(s)
            return
        now, then = p[s % L], p[(s + 1) % L]
        new = set()
        for a, b in lanes:
            for u, v in ((a, b), (b, a)):
                if u in here and v != then and not (now == v and then == u):
                    new.add(v)
        for u in here:
            if bay[u - 1] and u != then:
                new.add(u)
        here = new
        if not here:
            break
    print(-1)


main()
