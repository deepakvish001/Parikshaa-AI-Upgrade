import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    near = [[] for _ in range(m + 1)]
    cards = [data[2 + 3 * i:5 + 3 * i] for i in range(n)]
    for i, (a, b, w) in enumerate(cards):
        near[a].append(i)
        if b != a:
            near[b].append(i)
    def pay(i, s):
        a, b, w = cards[i]
        return w if s == b and a != b else 0
    def walk(root):
        seen = {root}
        used = set()
        order = [root]
        cost = 0
        extra = []
        for s in order:
            for i in near[s]:
                if i in used:
                    continue
                used.add(i)
                t = cards[i][0] + cards[i][1] - s
                if t in seen:
                    extra.append(i)
                else:
                    seen.add(t)
                    order.append(t)
                    cost += pay(i, t)
        return order, cost, extra
    done = set()
    total = 0
    for first in range(1, m + 1):
        if first in done:
            continue
        order, cost, extra = walk(first)
        done.update(order)
        if len(extra) > 1:
            print(-1)
            return
        if extra:
            e = extra[0]
            total += min(walk(s)[1] + pay(e, s) for s in cards[e][:2])
        else:
            total += min(walk(s)[1] for s in order)
    print(total)
main()
