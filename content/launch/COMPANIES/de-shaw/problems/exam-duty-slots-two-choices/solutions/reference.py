import sys


def cheapest_duty(m, a, b, w):
    # Teacher i may take slot a[i] for free or b[i] for w[i]. Return the smallest total, or -1.
    n = len(a)
    near = [[] for _ in range(m + 1)]
    for i in range(n):
        near[a[i]].append(i)
        if b[i] != a[i]:
            near[b[i]].append(i)
    def pay(i, slot):
        return w[i] if slot == b[i] and a[i] != b[i] else 0
    seen = [False] * (m + 1)
    used = [False] * n
    cost = [0] * (m + 1)
    total = 0
    for first in range(1, m + 1):
        if seen[first]:
            continue
        seen[first] = True
        order = [first]
        tree = []
        extra = -1
        start = 0
        for slot in order:
            for i in near[slot]:
                if used[i]:
                    continue
                used[i] = True
                other = a[i] + b[i] - slot
                if not seen[other]:
                    seen[other] = True
                    order.append(other)
                    tree.append((slot, other, i))
                    start += pay(i, other)
                elif extra < 0:
                    extra = i
                else:
                    return -1
        cost[first] = start
        for up, down, i in tree:
            cost[down] = cost[up] - pay(i, down) + pay(i, up)  # viz: move
        if extra < 0:
            total += min(cost[s] for s in order)
        else:
            x, y = a[extra], b[extra]
            total += min(cost[x] + pay(extra, x), cost[y] + pay(extra, y))
    return total
def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    print(cheapest_duty(m, data[2::3][:n], data[3::3][:n], data[4::3][:n]))
main()
