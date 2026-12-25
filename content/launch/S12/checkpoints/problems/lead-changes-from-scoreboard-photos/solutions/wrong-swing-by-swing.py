import sys


def swings(d, last, up, down):
    # most lead changes from margin d, when the last leader is last (1 or -1), with up and down ballots left
    other = -last
    need = abs(d + last)
    have = up if other == 1 else down
    if have < need:
        return 0
    first = (have - need) // 2
    second = (down if other == 1 else up) // 2
    stock = [first, second]
    k, turn = 1, 1
    while stock[turn]:
        stock[turn] -= 1
        k += 1
        turn = 1 - turn
    return k


def max_lead_changes(a, b):
    # a[i], b[i] are the votes in photo i. Return the most lead changes, or -1.
    photos = sorted(zip(a, b), key=lambda p: (p[0] + p[1], p[0]))
    x = y = 0
    best = {0: 0}
    for p, q in photos:
        up, down = p - x, q - y
        if up < 0 or down < 0:
            return -1
        if up + down == 0:
            continue
        d = x - y
        new = {}
        for last, count in best.items():
            starts = [(d, last, up, down, count)]
            if last == 0:
                starts = []
                if up:
                    starts.append((1, 1, up - 1, down, count))
                if down:
                    starts.append((-1, -1, up, down - 1, count))
            for margin, leader, u, v, c in starts:
                k = swings(margin, leader, u, v)
                end = leader if k % 2 == 0 else -leader
                if p != q:
                    end = 1 if p > q else -1
                new[end] = max(new.get(end, 0), c + k)  # viz: gap
        best = new
        x, y = p, q
    return max(best.values())


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(data[1 + 2 * i]) for i in range(n)]
    b = [int(data[2 + 2 * i]) for i in range(n)]
    print(max_lead_changes(a, b))


main()
