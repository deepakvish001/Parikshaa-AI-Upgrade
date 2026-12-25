import sys


def shared(a, b):
    s = 0
    while s < len(a) and s < len(b) and a[s] == b[s]:
        s += 1
    return s


def main():
    data = sys.stdin.read().split()
    w = data[1:]
    n = len(w)
    best = [None] * (n + 1)
    pair = [[shared(a, b) for b in w] for a in w]
    for mask in range(1, 1 << n):
        chosen = [i for i in range(n) if mask >> i & 1]
        cost = 0
        for x in range(len(chosen)):
            for y in range(x):
                cost += pair[chosen[x]][chosen[y]]
        m = len(chosen)
        if best[m] is None or cost < best[m]:
            best[m] = cost
    print(*best[1:])


main()
