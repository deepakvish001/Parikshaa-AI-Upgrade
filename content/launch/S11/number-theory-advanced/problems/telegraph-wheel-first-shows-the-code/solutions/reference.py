import sys
from math import isqrt


def first_second(p, k, b, a):
    # a holds the k multipliers of the tape. Return the first second showing b, or -1.
    turn = 1
    row = []
    target = b
    for x in a:
        row.append(target)
        turn = turn * x % p
        target = target * pow(x, p - 2, p) % p
    m = isqrt(p // k) + 1
    back = pow(turn, p - 2, p)
    table = {}
    offset = 0
    for j in range(m):
        for r in range(k):
            v = row[r]
            if v not in table:
                table[v] = offset  # viz: put
            offset += 1
            row[r] = v * back % p
    step = pow(turn, m, p)
    big = 1
    for i in range((p - 1) // m + 2):
        if big in table:
            return i * m * k + table[big]  # viz: hit
        big = big * step % p
    return -1


def main():
    data = sys.stdin.read().split()
    p, k, b = int(data[0]), int(data[1]), int(data[2])
    print(first_second(p, k, b, [int(v) for v in data[3:]]))


main()
