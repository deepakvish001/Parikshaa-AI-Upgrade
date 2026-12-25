import sys


def best_earning(m, w, fee, blocks):
    # fee[i] and blocks[i] (a list of (loads, rate)) describe field i. Return the largest total.
    best = [0] * (w + 1)
    for i in range(m):
        gain = [-fee[i]]
        for loads, rate in blocks[i]:
            for _ in range(loads):
                gain.append(gain[-1] + rate)
        size = len(gain) - 1
        new = best[:]
        stack = []
        pick = 0
        for x in range(1, w + 1):
            pick = max(pick, x - size)
            while pick + 1 < x and best[pick + 1] + gain[x - pick - 1] >= best[pick] + gain[x - pick]:
                pick += 1
            new[x] = max(best[x], best[pick] + gain[x - pick])
        while stack:
            lo, hi, a, b = stack.pop()
            x = (lo + hi) // 2
            top = -(1 << 62)
            pick = a
            for y in range(max(a, x - size), min(b, x - 1) + 1):
                value = best[y] + gain[x - y]
                if value > top:
                    top = value
                    pick = y
            if top > new[x]:
                new[x] = top
            if lo < x:  # viz: fill
                stack.append((lo, x - 1, a, pick))
            if x < hi:
                stack.append((x + 1, hi, pick, b))
        best = new
    return best[w]


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    m, w = data[0], data[1]
    at = 2
    fee, blocks = [], []
    for _ in range(m):
        fee.append(data[at])
        s = data[at + 1]
        at += 2
        blocks.append([(data[at + 2 * j], data[at + 2 * j + 1]) for j in range(s)])
        at += 2 * s
    print(best_earning(m, w, fee, blocks))


main()
