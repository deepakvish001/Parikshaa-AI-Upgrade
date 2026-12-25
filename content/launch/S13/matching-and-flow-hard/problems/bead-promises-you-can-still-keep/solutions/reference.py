import sys


def promised_beads(stock, left, right, events):
    # events holds (1, model, x) or (2, k, 0), all counted from 1. Return the promised numbers in order.
    n = len(left)
    pre = [0]
    for s in stock:
        pre.append(pre[-1] + s)
    size = 1
    while size < n:
        size *= 2
    inf = 10 ** 15
    total = [0] * (2 * size)     # promises inside the block
    low = [inf] * (2 * size)     # min over b of pre[R[b]] - promises from the block's start to b
    high = [-inf] * (2 * size)   # max over a of pre[L[a] - 1] + promises from a to the block's end
    for i in range(n):
        low[size + i] = pre[right[i]]
        high[size + i] = pre[left[i] - 1]
    for v in range(size - 1, 0, -1):
        low[v] = min(low[2 * v], low[2 * v + 1])
        high[v] = max(high[2 * v], high[2 * v + 1])

    def change(i, x):
        v = size + i
        total[v] += x
        low[v] -= x
        high[v] += x
        v >>= 1
        while v:
            a = 2 * v
            b = a + 1
            total[v] = total[a] + total[b]
            low[v] = min(low[a], low[b] - total[a])
            high[v] = max(high[b], high[a] + total[b])
            v >>= 1

    def room(i):
        v = size + i
        best_low = low[v]
        best_high = high[v] - total[v]
        after, before = total[v], 0
        while v > 1:
            side = v ^ 1
            if v & 1:
                best_high = max(best_high, high[side] + before)
                before += total[side]
            else:
                best_low = min(best_low, low[side] - after)
                after += total[side]
            v >>= 1
        return best_low - best_high

    got = [0] * (len(events) + 1)
    answer = []
    for e, (kind, i, x) in enumerate(events, 1):
        if kind == 1:
            got[e] = min(x, room(i - 1))  # viz: ask
            change(i - 1, got[e])
            answer.append(got[e])
        else:
            change(events[i - 1][1] - 1, -got[i])  # viz: cancel
    return answer


def main():
    data = [int(x) for x in sys.stdin.buffer.read().split()]
    m, n, q = data[:3]
    stock = data[3:3 + m]
    pos = 3 + m
    left = data[pos:pos + 2 * n:2]
    right = data[pos + 1:pos + 2 * n:2]
    pos += 2 * n
    events = []
    for _ in range(q):
        if data[pos] == 1:
            events.append((1, data[pos + 1], data[pos + 2]))
            pos += 3
        else:
            events.append((2, data[pos + 1], 0))
            pos += 2
    print("\n".join(map(str, promised_beads(stock, left, right, events))))


main()
