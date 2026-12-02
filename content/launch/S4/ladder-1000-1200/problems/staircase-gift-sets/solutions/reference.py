import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, b = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]
    # The set is boxes l..r (0-based). total is their price.
    l, total, best = 0, 0, 0
    for r in range(n):
        if r > 0 and p[r] < p[r - 1]:
            # the price drops: no set can hold both r - 1 and r, so start again at r
            l = r
            total = 0  # viz: drop
        total += p[r]  # viz: add
        while total > b:
            total -= p[l]
            l += 1  # viz: shrink
        if r - l + 1 > best:
            best = r - l + 1  # viz: best
    sys.stdout.write(f"{best}\n")


main()
