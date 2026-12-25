import sys


def load_carts(n, k, least, weight):
    # Return (wear, list of the k numbers of sacks), or (-1, []) if it is impossible.
    if k * least > n:
        return -1, []
    before = [0] * (n + 1)
    for i in range(n):
        before[i + 1] = before[i] + weight[i]

    def loading(fee, side):
        # the cuts of a cheapest loading with this fee; side = 1: fewest carts, side = -1: most carts
        value, carts, back = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
        line, since = [], []  # start points, and the load from which each one is the best
        head = 0
        for end in range(least, n + 1):
            new = end - least
            if new == 0 or new >= least:
                while True:
                    if len(line) == head:
                        start = -1
                        break
                    old = line[-1]
                    rise = value[new] - value[old]
                    run = 2 * (before[new] - before[old])
                    wins_tie = carts[new] < carts[old]
                    if run == 0:
                        start = -1 if rise < 0 or rise == 0 and wins_tie else 10**18
                    else:
                        start = -(-rise // run) if wins_tie else rise // run + 1
                    if start > since[-1]:
                        break
                    line.pop()
                    since.pop()
                line.append(new)
                since.append(start)
            load = before[end]
            while head + 1 < len(line) and since[head + 1] <= load:
                head += 1
            cut = line[head]
            value[end] = value[cut] - 2 * load * before[cut] + 2 * load * load + fee
            carts[end] = carts[cut] + side
            back[end] = cut
        cuts = [n]
        while cuts[-1]:
            cuts.append(back[cuts[-1]])
        return cuts[::-1]

    lo, hi = -before[n] ** 2 - 1, before[n] ** 2 + 1
    while lo < hi:
        fee = (lo + hi) // 2  # viz: fee
        if len(loading(fee, 1)) - 1 <= k:
            hi = fee
        else:
            lo = fee + 1
    few, many = loading(lo, 1), loading(lo, -1)
    ahead = k - (len(few) - 1)
    i = 0
    while few[i + 1] < many[i + 1 + ahead]:
        i += 1
    cuts = many[:i + ahead + 1] + few[i + 1:]
    wear = sum((before[q] - before[p]) ** 2 for p, q in zip(cuts, cuts[1:]))
    return wear, [q - p for p, q in zip(cuts, cuts[1:])]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    wear, sizes = load_carts(data[0], data[1], data[2], data[3:])
    print(wear)
    if wear >= 0:
        print(*sizes)


main()
