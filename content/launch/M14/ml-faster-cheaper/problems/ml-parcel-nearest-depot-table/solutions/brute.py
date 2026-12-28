import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, d = data[at:at + 3]
        at += 3
        parcels = [data[at + i * d:at + i * d + d] for i in range(n)]
        at += n * d
        depots = [data[at + j * d:at + j * d + d] for j in range(m)]
        at += m * d
        for p in parcels:
            best, where = None, -1
            for j, q in enumerate(depots):
                gap = 0
                for a, b in zip(p, q):
                    gap += (a - b) * (a - b)
                if best is None or gap < best:
                    best, where = gap, j
            print(where, best)


main()
