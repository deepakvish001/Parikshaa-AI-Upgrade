import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for t in range(q):
        n, a, b = int(data[1 + 3 * t]), int(data[2 + 3 * t]), int(data[3 + 3 * t])
        # Walk the multiples of a and of b in increasing order, like merging 2 sorted lists.
        # A number on both lists is 1 lucky ticket, so both lists move past it.
        x, y, cur = a, b, 0
        for _ in range(n):
            cur = min(x, y)
            if x == cur:
                x += a
            if y == cur:
                y += b
        out.append(cur)
    print("\n".join(map(str, out)))


main()
