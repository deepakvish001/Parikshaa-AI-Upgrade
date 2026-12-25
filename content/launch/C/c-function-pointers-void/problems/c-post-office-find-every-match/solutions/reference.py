import sys


def main():
    d = sys.stdin.read().split()
    n, m, q = int(d[0]), int(d[1]), int(d[2])
    tok = [int(x) for x in d[3:3 + n]]
    p = 3 + n
    par = [(d[p + 2 * i], int(d[p + 2 * i + 1])) for i in range(m)]
    p += 2 * m
    for i in range(q):
        kind, key = d[p + 2 * i], d[p + 2 * i + 1]
        if kind == "T":
            hits = [j + 1 for j, v in enumerate(tok) if v == int(key)]
        elif kind == "W":
            hits = [j + 1 for j, x in enumerate(par) if x[1] >= int(key)]
        else:
            hits = [j + 1 for j, x in enumerate(par) if x[0] == key]
        if hits:
            print(len(hits), hits[0], hits[-1], sum(hits))
        else:
            print(0)


main()
