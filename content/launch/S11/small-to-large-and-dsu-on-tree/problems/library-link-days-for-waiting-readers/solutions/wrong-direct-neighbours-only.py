import sys


def served_days(n, hb, ht, rb, rt, a, b):
    # holding j: (hb[j], ht[j]); reader i: (rb[i], rt[i]); link of day d: (a[d-1], b[d-1]).
    parent = list(range(n + 1))
    state = [dict() for _ in range(n + 1)]
    days = [-1] * len(rb)
    for branch, title in zip(hb, ht):
        state[branch][title] = True
    for i in range(len(rb)):
        known = state[rb[i]].get(rt[i])
        if known is True:
            days[i] = 0
        elif known is None:
            state[rb[i]][rt[i]] = [i]
        else:
            known.append(i)

    def root(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    for day in range(1, len(a) + 1):
        x, y = a[day - 1], b[day - 1]  # viz: link
        if state[x] is None or state[y] is None:
            continue
        if x == y:
            continue
        if len(state[x]) < len(state[y]):
            x, y = y, x
        parent[y] = x
        big = state[x]
        for title, value in state[y].items():
            other = big.get(title)
            if other is None:
                big[title] = value
            elif other is True or value is True:
                waiting = value if other is True else other
                big[title] = True
                if waiting is not True:
                    for i in waiting:
                        days[i] = day  # viz: serve
            else:
                if len(other) < len(value):
                    other, value = value, other
                    big[title] = other
                other.extend(value)
        state[y] = None
    return days


def main():
    data = sys.stdin.read().split()
    n, h, r, m = map(int, data[:4])
    nums = [int(x) for x in data[4:]]
    u, w = 2 * h, 2 * h + 2 * r
    print(*served_days(n, nums[0:u:2], nums[1:u:2], nums[u:w:2], nums[u + 1:w:2], nums[w::2], nums[w + 1::2]))


main()
