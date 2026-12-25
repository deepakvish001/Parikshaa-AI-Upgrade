import sys


def best_turn(n, a, b):
    # a[j] is the height of tooth j, b[i] the limit of hole i. Return (least work, smallest turn, number of turns).
    teeth = bytes(a)
    holes = bytes(b[::-1])
    total = 0
    for v in range(1, 9):
        high = bytearray(3 * n)
        high[0::3] = teeth.translate(bytes(1 if h >= v else 0 for h in range(256)))
        low = bytearray(3 * n)
        low[0::3] = holes.translate(bytes(1 if h < v else 0 for h in range(256)))
        total += int.from_bytes(high, "little") * int.from_bytes(low, "little")  # viz: level
    raw = total.to_bytes(6 * n, "little")
    product = [x | y << 8 | z << 16 for x, y, z in zip(raw[0::3], raw[1::3], raw[2::3])]
    works = []
    for r in range(n):
        works.append(product[n - 1 + r] + (product[r - 1] if r else 0))  # viz: fold
    best = min(works)
    return best, (n - works.index(best)) % n, works.count(best)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*best_turn(n, data[1:1 + n], data[1 + n:1 + 2 * n]))


main()
