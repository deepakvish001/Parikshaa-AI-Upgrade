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
    size = [sum(e for q, e in powers(x)) for x in a]
    for c in size:
        s ^= c
    if s == 0:
        return 0, 0
    for i, x in enumerate(a):
        want = size[i] ^ s
        if want < size[i]:
            drop = size[i] - want
            for q, e in sorted(powers(x), reverse=True):
                take = min(e, drop)
                x //= q**take
                drop -= take
            return i + 1, x
    return 0, 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1 : n + 1]]
    print(*winning_move(n, a))


main()
