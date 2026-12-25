import sys
from heapq import heappush, heappop


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    x = data[2:2 + n]
    def join(label, a, b):
        label = list(label)
        new = min(v for v in (label[a], label[b]) if v >= 0) if max(label[a], label[b]) >= 0 else min(a, b)
        old = {label[a], label[b]} - {-1}
        label = [new if v in old else v for v in label]
        label[a] = label[b] = new
        return tuple(label)
    odd, label = 0, (-1,) * n
    for i in range(m):
        a, b = data[2 + n + 2 * i] - 1, data[3 + n + 2 * i] - 1
        odd ^= (1 << a) ^ (1 << b)
        label = join(label, a, b)
    queue = [(0, odd, label)]
    seen = set()
    while queue:
        cost, odd, label = heappop(queue)
        if (odd, label) in seen:
            continue
        seen.add((odd, label))
        if odd == 0 and len(set(label) - {-1}) <= 1:
            print(cost)
            return
        for a in range(n):
            for b in range(a + 1, n):
                heappush(queue, (cost + x[b] - x[a], odd ^ (1 << a) ^ (1 << b), join(label, a, b)))


main()
