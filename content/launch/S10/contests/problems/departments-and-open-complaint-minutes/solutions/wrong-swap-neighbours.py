import sys


def min_open_minutes(d, complaints):
    # d[i]: minutes of department i + 1. complaints: bit masks. Return the smallest total.
    k, m = len(d), len(complaints)
    size = 1 << k
    inside = [0] * size
    for need in complaints:
        inside[need] += 1
    for bit in range(k):
        step = 1 << bit
        for base in range(0, size, 2 * step):
            for s in range(base, base + step):
                inside[s + step] += inside[s]
    full = size - 1
    best = [1 << 62] * size
    best[0] = 0
    def cost(order):
        total, done = 0, 0
        for x in order:
            total += d[x] * (m - inside[done] - inside[full ^ done ^ (1 << x)])
            done |= 1 << x
        return total

    order = list(range(k))
    now = cost(order)
    again = True
    while again:
        again = False
        for i in range(k - 1):
            order[i], order[i + 1] = order[i + 1], order[i]
            new = cost(order)
            if new < now:
                now, again = new, True
            else:
                order[i], order[i + 1] = order[i + 1], order[i]
    return now
    for done in range(size - 1):
        value = best[done]
        closed = m - inside[done]
        rest = full ^ done
        left = rest
        while left:
            bit = left & -left
            x = bit.bit_length() - 1
            total = value + d[x] * (closed - inside[rest ^ bit])
            if total < best[done | bit]:
                best[done | bit] = total
            left ^= bit
    return best[full]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    k, m = data[0], data[1]
    d = data[2:2 + k]
    at = 2 + k
    complaints = []
    for _ in range(m):
        c = data[at]
        need = 0
        for x in data[at + 1:at + 1 + c]:
            need |= 1 << (x - 1)
        complaints.append(need)
        at += 1 + c
    print(min_open_minutes(d, complaints))


main()
