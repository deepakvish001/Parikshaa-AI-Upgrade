import sys


def plan_totals(n, load, changes, asks):
    # changes[k-1] = (p, h, x) makes plan k. asks: list of (v, l, r). Return the answers.
    m = len(changes)
    children = [[] for _ in range(m + 1)]
    for k in range(1, m + 1):
        children[changes[k - 1][0]].append(k)
    questions = [[] for _ in range(m + 1)]
    for j, (v, l, r) in enumerate(asks):
        questions[v].append((l, r, j))
    value = [0] + list(load)
    tree = [0] * (n + 1)

    def add(i, delta):
        while i <= n:
            tree[i] += delta
            i += i & -i

    def prefix(i):
        total = 0
        while i:
            total += tree[i]
            i &= i - 1
        return total

    for i in range(1, n + 1):
        add(i, value[i])
    old = [0] * (m + 1)
    answer = [0] * len(asks)
    stack = [0]
    while stack:
        k = stack.pop()
        if k >= 0:
            if k:
                _, h, x = changes[k - 1]
                old[k] = load[h - 1]
                add(h, x - value[h])
                value[h] = x  # viz: enter
                stack.append(~k)
            for l, r, j in questions[k]:
                answer[j] = prefix(r) - prefix(l - 1)
            stack.extend(children[k])
        else:
            k = ~k
            h = changes[k - 1][1]
            add(h, old[k] - value[h])
            value[h] = old[k]  # viz: leave
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    load = data[3:3 + n]
    at = 3 + n
    changes = [data[at + 3 * k:at + 3 * k + 3] for k in range(m)]
    at += 3 * m
    asks = [data[at + 3 * j:at + 3 * j + 3] for j in range(q)]
    print(*plan_totals(n, load, changes, asks))


main()
