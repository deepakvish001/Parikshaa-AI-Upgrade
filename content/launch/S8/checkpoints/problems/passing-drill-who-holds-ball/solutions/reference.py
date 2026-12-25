import sys


def after_passes(to, s, k):
    # to[i] for i = 1..n (to[0] is unused). Return (holder, different holders).
    first = [-1] * len(to)
    order = []
    at = s
    while first[at] < 0:
        first[at] = len(order)
        order.append(at)  # viz: pass
        at = to[at]
    if k < len(order):
        return order[k], k + 1
    start = first[at]
    return order[start + (k - start) % (len(order) - start)], len(order)


def main():
    data = sys.stdin.read().split()
    s, k = int(data[1]), int(data[2])
    to = [0] + [int(x) for x in data[3:]]
    print(*after_passes(to, s, k))


main()
