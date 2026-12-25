import sys


def winning_move(n, a):
    # a[i] is the number of medals of box i + 1. Return (box, medals left) or (0, 0).
    top = max(a)
    low = list(range(top + 1))
    for q in range(int(top**0.5), 1, -1):
        low[q * q :: q] = [q] * len(range(q * q, top + 1, q))

    def powers(x):
        out = []
        while x > 1:
            q, e = low[x], 0
            while x % q == 0:
                x //= q
                e += 1
            out.append((q, e))
        return out

    s = 0
    for x in a:
        for q, e in powers(x):
            s ^= e  # viz: heap
    if s == 0:
        return 0, 0
    for i, x in enumerate(a):
        best = x
        for q, e in powers(x):
            if e ^ s < e:
                best = min(best, x // q ** (e - (e ^ s)))
        if best < x:
            return i + 1, best  # viz: move
    return 0, 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1 : n + 1]]
    print(*winning_move(n, a))


main()
