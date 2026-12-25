import sys
from bisect import bisect_left, bisect_right

K = 32


def longest_stretches(year, eras):
    # eras[i] = (x, y). Return one length for each. Sets of trays are kept as the bits of big integers.
    n = len(year)
    coins = sorted(range(n), key=year.__getitem__)
    values = [year[i] for i in coins]
    empty = bytes(n // 8 + 1)

    def trays(a, b):
        bits = bytearray(empty)
        for p in coins[a:b]:
            bits[p >> 3] |= 1 << (p & 7)
        return int.from_bytes(bits, "little")

    prefix = [0]
    for start in range(0, n, K):
        prefix.append(prefix[-1] | trays(start, start + K))
    out = []
    for x, y in eras:
        i, j = bisect_left(values, x), bisect_right(values, y)
        lit = prefix[j // K] ^ prefix[i // K] ^ trays(j // K * K, j) ^ trays(i // K * K, i)
        best = 0
        if lit:
            runs = [lit]
            while True:
                longer = runs[-1] & (runs[-1] >> (1 << (len(runs) - 1)))
                if not longer:
                    break
                runs.append(longer)
            top = len(runs) - 1
            current, best = runs[top], 1 << top
            for k in range(top - 1, -1, -1):
                longer = current & (runs[k] >> best)
                if longer:
                    current = longer
                    best += 1 << k
        out.append(best)  # viz: ask
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    year = [next(data) for _ in range(n)]
    eras = [(next(data), next(data)) for _ in range(q)]
    print(*longest_stretches(year, eras), sep="\n")


main()
