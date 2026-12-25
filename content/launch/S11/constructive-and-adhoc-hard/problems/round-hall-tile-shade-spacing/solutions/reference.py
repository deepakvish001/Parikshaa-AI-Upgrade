import sys


def shade_ring(n, a, b):
    # Return the shades of places 1..n, or [] if no ring is valid.
    if n == 1 or a == 1 or b == 1:
        return list(range(1, n + 1))
    if a * b >= n:
        return []
    ring = []
    for rem in range(b - 1, -1, -1):
        for shade in range(rem + 1, n + 1, b):
            ring.append(shade)  # viz: lay
    return ring


def main():
    data = sys.stdin.read().split()
    out = []
    for q in range(int(data[0])):
        n, a, b = map(int, data[1 + 3 * q:4 + 3 * q])
        ring = shade_ring(n, a, b)
        out.append(" ".join(map(str, ring)) if ring else "-1")
    print("\n".join(out))


main()
