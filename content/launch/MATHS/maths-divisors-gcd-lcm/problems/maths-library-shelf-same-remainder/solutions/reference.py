import sys
import math


def same_remainder(a, queries):
    # queries is a list of (l, r), positions start at 1.
    table = [[abs(y - x) for x, y in zip(a, a[1:])]]
    half = 1
    while 2 * half <= len(table[0]):
        prev = table[-1]
        table.append(list(map(math.gcd, prev, prev[half:])))
        half *= 2
    answers = []
    for l, r in queries:
        length = r - l
        g = 0
        if length > 0:
            k = length.bit_length() - 1
            g = math.gcd(table[k][l - 1], table[k][r - 1 - (1 << k)])
        answers.append(g)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = data[2:2 + n]
    rest = data[2 + n:]
    queries = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, same_remainder(a, queries))))


main()
