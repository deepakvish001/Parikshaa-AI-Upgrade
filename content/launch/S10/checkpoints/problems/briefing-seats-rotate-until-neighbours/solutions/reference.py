import sys


def first_whistle(p, a, b):
    # p[i] for i = 1..n is the seat after seat i (p[0] is unused). Return the whistles or -1.
    def loop(start):
        seats = [start]
        x = p[start]
        while x != start:
            seats.append(x)  # viz: walk
            x = p[x]
        return seats

    first = loop(a)
    size1 = len(first)
    if b in first:
        gap = first.index(b)
        for t in range(size1):
            if abs(first[t] - first[(t + gap) % size1]) == 1:
                return t
        return -1
    second = loop(b)
    size2 = len(second)
    where = {seat: i for i, seat in enumerate(second)}
    g, rest = size1, size2
    while rest:
        g, rest = rest, g % rest
    mod = size2 // g
    inverse = pow(size1 // g, -1, mod) if mod > 1 else 0
    best = -1
    for u, x in enumerate(first):
        for y in (x - 1, x + 1):
            if y in where:  # viz: near
                diff = where[y] - u
                if diff % g == 0:
                    t = u + size1 * (diff // g * inverse % mod)
                    if best < 0 or t < best:
                        best = t
    return best


def main():
    data = sys.stdin.read().split()
    a, b = int(data[1]), int(data[2])
    p = [0] + [int(x) for x in data[3:]]
    print(first_whistle(p, a, b))


main()
