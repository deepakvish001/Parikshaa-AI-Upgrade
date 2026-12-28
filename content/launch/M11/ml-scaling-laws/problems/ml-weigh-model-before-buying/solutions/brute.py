import sys


def main():
    rows = sys.stdin.read().split("\n")
    for row in rows[1:int(rows[0]) + 1]:
        V, d, L, h, g, f, tied, s, D, p, b = map(int, row.split())
        k = d // h
        stored = [V * d]
        used = []
        cache = 0
        for _ in range(L):
            layer = [d * h * k, d * g * k, d * g * k, h * k * d, d * f, d * f, f * d]
            stored += layer + [d, d]
            used += layer
            for _ in ("keys", "values"):
                cache += b * s * g * k * p
        stored.append(d)
        used.append(d * V)
        if tied == 0:
            stored.append(d * V)
        count = sum(stored)
        one_token = sum(2 * x for x in used)
        for _ in range(L):
            one_token += 2 * s * d
            one_token += 2 * s * d
        forward = one_token * D
        backward = 2 * forward
        memory = count * p + count * p + count * 4 + count * 4
        print(count, forward + backward, memory, cache)


main()
