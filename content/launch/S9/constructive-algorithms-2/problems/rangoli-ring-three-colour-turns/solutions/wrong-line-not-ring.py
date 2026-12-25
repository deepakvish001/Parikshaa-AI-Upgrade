import sys


def paint_ring(n, d, ring):
    # Return the finished ring of n letters, or "" if no painting has turn score d.
    order = "RYG"
    colour = [order.index(ch) if ch != "." else -1 for ch in ring]
    fixed = [i for i in range(n) if colour[i] >= 0]
    if not fixed:
        colour[0] = 0
        fixed = [0]
    stretches = []
    total = 0
    for k in range(len(fixed) - 1 if len(fixed) > 1 else 1):
        start = fixed[k]
        end = fixed[(k + 1) % len(fixed)]
        length = (end - start - 1) % n + 1
        rest = (colour[end] - colour[start]) % 3
        if rest % 2 != length % 2:
            rest += 3
        low = -length + (rest + length) % 6
        if low > length:
            return ""
        high = length - (length - rest) % 6
        stretches.append((start, length, low, high))  # viz: cut
        total += low
    extra = d - total
    if extra < 0 or extra % 6:
        return ""
    for start, length, low, high in stretches:
        add = min(extra, high - low)
        extra -= add
        ups = (length + low + add) // 2
        now = colour[start]
        for step in range(1, length):
            now = (now + (1 if step <= ups else 2)) % 3
            colour[(start + step) % n] = now  # viz: paint
    if extra:
        return ""
    return "".join(order[c] for c in colour)


def main():
    data = sys.stdin.read().split()
    n, d, ring = int(data[0]), int(data[1]), data[2]
    print(paint_ring(n, d, ring) or -1)


main()
