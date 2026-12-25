import sys
from operator import add, mul


def rope_triples(n, a):
    bits = 12
    many = [0] * (1 << bits)
    for x in a:
        many[x] += 1
    three = [0] * (1 << bits)
    for x in range(1, 1 << bits):
        three[x] = three[x >> 1] * 3 + (x & 1)
    # table[w]: digit 0 or 2 of w fixes a bit to 0 or 1, digit 1 leaves it free
    table = [0] * 3**bits
    for x in range(1 << bits):
        table[2 * three[x]] = many[x]
    step = 1
    while step < len(table):
        for at in range(0, len(table), 3 * step):
            table[at + step:at + 2 * step] = map(add, table[at:at + step], table[at + 2 * step:at + 3 * step])
        step *= 3
    tags = [x for x in range(1 << bits) if many[x]]
    codes = [three[x] for x in tags]
    f = [many[x] for x in tags]
    s1, s2, s3 = sum(f), sum(x * x for x in f), sum(x**3 for x in f)
    total = (s1**3 - 3 * s1 * s2 + 2 * s3) // 6
    after, squares = s1, s2
    look = table.__getitem__
    for i in range(len(tags)):
        after -= f[i]
        squares -= f[i] * f[i]
        between = sum(map(mul, f[i + 1:], map(look, map(codes[i].__add__, codes[i + 1:]))))
        flat = f[i] * (between - f[i] * after - squares)
        total -= flat  # viz: tag
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(rope_triples(data[0], data[1:]))


main()
