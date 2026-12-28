import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        T, m, n = data[at:at + 3]
        at += 3
        missed = [0] * n
        for _ in range(T):
            pile = {}
            for f in data[at:at + m]:
                pile[f] = pile.get(f, 0) + 1
            at += m
            for f in range(n):
                if f not in pile:
                    missed[f] += 1
            print(" ".join(str(pile.get(f, 0)) for f in range(n)), "%.6f" % (len(pile) / n))
        print(" ".join(map(str, missed)))
        out = 1.0
        for _ in range(m):
            out *= (n - 1) / n
        print("%.6f" % (1 - out))


main()
