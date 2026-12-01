import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    hx, hy, n = int(data[0]), int(data[1]), int(data[2])
    pts = []
    for i in range(n):
        x, y = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        d = abs(x - hx) + abs(y - hy)
        pts.append((d, x, y))              # viz: make
    # Tuples compare item by item: first d, then x, then y. That is exactly the order we need.
    pts.sort()
    count = len(pts)                       # viz: sorted
    for d, x, y in pts:
        out.append(f"{x} {y}")             # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
