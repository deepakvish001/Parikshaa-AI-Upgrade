import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    r, c, q = next(it), next(it), next(it)
    hall = {i: {} for i in range(r)}
    for _ in range(q):
        kind = next(it)
        if kind == 1:
            i, j, v = next(it), next(it), next(it)
            hall[i][j] = v
        elif kind == 2:
            a, b = next(it), next(it)
            hall[a], hall[b] = hall[b], hall[a]
        elif kind == 3:
            hall[next(it)] = {}
        else:
            print(sum(hall[next(it)].values()))
    for i in range(r):
        print(" ".join(str(hall[i].get(j, 0)) for j in range(c)))


main()
