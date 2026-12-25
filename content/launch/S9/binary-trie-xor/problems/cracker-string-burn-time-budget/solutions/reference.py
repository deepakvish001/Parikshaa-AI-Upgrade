import sys


def best_show(n, T, c, t):
    size = 20 * (n + 1) + 2
    child = [0] * (2 * size)
    alive = [0] * size
    used = 1

    def change(value, step):
        nonlocal used
        node = 0
        for b in range(19, -1, -1):
            slot = 2 * node + ((value >> b) & 1)
            node = child[slot]
            if not node:
                node = child[slot] = used
                used += 1
            alive[node] += step

    pre = [0] * (n + 1)
    spent = [0] * (n + 1)
    change(0, 1)
    left = 0
    best = -1
    for end in range(1, n + 1):
        pre[end] = pre[end - 1] ^ c[end - 1]
        spent[end] = spent[end - 1] + t[end - 1]
        while left < end and spent[end] - spent[left] > T:
            change(pre[left], -1)  # viz: drop
            left += 1
        if left < end:
            node, found, want = 0, 0, pre[end]
            for b in range(19, -1, -1):
                bit = 1 - ((want >> b) & 1)
                nxt = child[2 * node + bit]
                if nxt and alive[nxt]:
                    found |= 1 << b
                    node = nxt
                else:
                    node = child[2 * node + 1 - bit]
            best = max(best, found)  # viz: ask
        change(pre[end], 1)  # viz: add
    return best


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    c = [int(x) for x in data[2:2 + n]]
    t = [int(x) for x in data[2 + n:]]
    print(best_show(n, limit, c, t))


main()
