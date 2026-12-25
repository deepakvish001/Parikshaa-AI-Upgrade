import sys


def build_queue(n, s):
    low = n * (n + 1) // 2
    if s < low or s > n * n:
        return []
    extra = s - low
    order = list(range(1, n + 1))
    if extra == 0:
        return order
    size = 2
    while size * (size - 1) // 2 < extra:
        size += 1  # viz: grow
    start = n - size + 1
    first = start + extra - (size - 1) * (size - 2) // 2
    tail = [first]
    if first != n:
        tail.append(n)
    tail += [t for t in range(start, n) if t != first]
    return order[:start - 1] + tail  # viz: tail


def main():
    n, s = map(int, sys.stdin.read().split())
    order = build_queue(n, s)
    if order:
        print(*order)
    else:
        print(-1)


main()
