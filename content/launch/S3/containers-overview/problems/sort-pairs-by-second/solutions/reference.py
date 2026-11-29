import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    orders = []
    for i in range(n):
        a = int(data[1 + 2 * i])
        b = int(data[2 + 2 * i])
        # A tuple compares its first field first. Store the day b first, the order number a second.
        orders.append((b, a))   # viz: read
    orders.sort()   # viz: sort
    for b, a in orders:
        out.append(f"{a} {b}")   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
