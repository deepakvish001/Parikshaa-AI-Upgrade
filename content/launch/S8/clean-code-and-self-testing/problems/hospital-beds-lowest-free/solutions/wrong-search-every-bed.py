import sys


def main():
    data = sys.stdin.read().split()
    k, q = int(data[0]), int(data[1])
    bed = [None] * k
    line, order, got = [], [], {}
    for i in range(q):
        kind, p = data[2 + 2 * i], int(data[3 + 2 * i])
        if kind == "A":
            order.append(p)
            got[p] = 0
            for b in range(k):
                if bed[b] is None:
                    bed[b] = p
                    got[p] = b + 1
                    break
            else:
                line.append(p)
        elif p in line:
            line.remove(p)
        else:
            b = bed.index(p)
            bed[b] = None
            if line:
                bed[b] = line.pop(0)
                got[bed[b]] = b + 1
    print(*[got[p] for p in order])


main()
