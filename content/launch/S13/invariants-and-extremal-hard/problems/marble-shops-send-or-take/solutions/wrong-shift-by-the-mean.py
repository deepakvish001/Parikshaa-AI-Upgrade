import sys


def cheapest_moves(n, p, have, want, cost):
    # all lists use indexes 1..n. Return the smallest cost, or -1.
    extra = [0] * (n + 1)
    for v in range(1, n + 1):
        extra[v] = have[v] - want[v]
    for v in range(n, 1, -1):
        extra[p[v]] += extra[v]
    if extra[1] != 0:
        return -1
    sends = [0] * (n + 1)
    for v in range(2, n + 1):
        sends[v] = sends[p[v]] + extra[v]  # viz: link
    total, seen, shift = sum(cost[1:]), 0, 0
    for v in sorted(range(1, n + 1), key=lambda v: sends[v]):
        seen += cost[v]
        if 2 * seen >= total:
            shift = sends[v]
            break
    shift = round(sum(cost[v] * sends[v] for v in range(1, n + 1)) / total)
    return sum(cost[v] * abs(sends[v] - shift) for v in range(1, n + 1))


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    p = [0, 0] + data[1:n]
    rest = data[n:]
    print(cheapest_moves(n, p, [0] + rest[:n], [0] + rest[n:2 * n], [0] + rest[2 * n:]))


main()
