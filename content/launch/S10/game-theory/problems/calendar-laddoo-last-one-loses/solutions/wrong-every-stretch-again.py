import sys


def good_stretches(n, a):
    # a has the n trays in order. Return the number of stretches Gauri wins.
    total = 0
    for l in range(n):
        xor, big = 0, False
        for r in range(l, n):
            xor ^= a[r]
            big = big or a[r] > 1
            total += (xor != 0) if big else (xor == 0)
    return total
    seen = {0: 1}
    prefix, run, total = 0, 0, 0
    for i, x in enumerate(a):
        prefix ^= x
        run = run + 1 if x == 1 else 0
        same = seen.get(prefix, 0)
        total += i + 1 - same - run % 2  # viz: day
        seen[prefix] = same + 1
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(good_stretches(data[0], data[1:]))


main()
