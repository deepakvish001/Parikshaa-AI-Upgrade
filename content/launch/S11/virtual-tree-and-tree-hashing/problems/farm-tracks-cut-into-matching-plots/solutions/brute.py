import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    par = [0, 0] + [int(x) for x in data[1:]]
    good = set()
    for mask in range(1 << (n - 1)):
        kids = [[] for _ in range(n + 1)]
        gates = [1]
        for v in range(2, n + 1):
            if mask >> (v - 2) & 1:
                gates.append(v)
            else:
                kids[par[v]].append(v)

        def shape(v):
            return "(" + "".join(sorted(shape(c) for c in kids[v])) + ")"

        if len({shape(g) for g in gates}) == 1:
            good.add(len(gates))
    print(len(good))
    print(*sorted(good))


main()
