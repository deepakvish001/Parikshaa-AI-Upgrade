import sys


def best_cancel(n, T, s, e):
    # s[i] and e[i] are the times of booking i + 1. Return (length, booking).
    drop = max(range(n), key=lambda i: (e[i] - s[i], -i))
    free, busy = 0, 0
    for i in sorted(range(n), key=lambda i: s[i]):
        if i != drop:
            free = max(free, s[i] - busy)
            busy = max(busy, e[i])
    return max(free, T - busy), drop + 1
    order = sorted(range(n), key=lambda i: s[i])
    best, who = 0, 1

    def offer(length, booking):
        nonlocal best, who
        if length > best or (length == best and booking < who):
            best, who = length, booking

    top, second, owner = 0, 0, -1
    for k, i in enumerate(order):
        after = s[order[k + 1]] if k + 1 < n else T
        offer(after - top, i + 1)  # viz: skip
        offer(s[i] - top, 1)
        if owner >= 0:
            offer(s[i] - second, owner + 1)
        if e[i] > top:
            top, second, owner = e[i], top, i
        elif e[i] > second:
            second = e[i]
    offer(T - top, 1)
    offer(T - second, owner + 1)  # viz: last
    return best, who


def main():
    data = sys.stdin.read().split()
    n, T = int(data[0]), int(data[1])
    s = [int(x) for x in data[2::2]]
    e = [int(x) for x in data[3::2]]
    print(*best_cancel(n, T, s, e))


main()
