import sys


MOD = 1000000007


def total_colours(a):
    vector = [0] * 30
    where = [0] * 30
    total = 0
    for r, x in enumerate(a, 1):
        at = r
        while x:
            bit = x.bit_length() - 1
            if not vector[bit]:
                vector[bit], where[bit] = x, at
                break
            if where[bit] < at:
                vector[bit], x = x, vector[bit]
                where[bit], at = at, where[bit]
            x ^= vector[bit]
        part, previous, ways = 0, r, 1
        for t in sorted([t for t in where if t], reverse=True):
            part += (previous - t) * ways
            previous = t
            ways *= 2
        part += previous * ways
        total = (total + part) % MOD  # viz: end
    return total


def main():
    data = sys.stdin.read().split()
    print(total_colours(list(map(int, data[1:]))))


main()
