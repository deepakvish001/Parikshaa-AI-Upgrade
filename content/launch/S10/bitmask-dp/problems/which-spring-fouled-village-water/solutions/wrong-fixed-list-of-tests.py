import sys


def cheapest_search(n, tests):
    # tests is a list of (a, b, mask). Return the smallest sure cost, or -1.
    far = 10**12
    seen = {(0,) * 0: 0}
    state = {tuple([0] * n): 0}
    for a, b, mask in tests:
        for groups, paid in list(state.items()):
            new = {}
            labels = []
            for i in range(n):
                key = (groups[i], mask >> i & 1)
                labels.append(new.setdefault(key, len(new)))
            labels = tuple(labels)
            if paid + max(a, b) < state.get(labels, far):
                state[labels] = paid + max(a, b)
        if len(state) > 4000:
            state = dict(sorted(state.items(), key=lambda kv: (-len(set(kv[0])), kv[1]))[:4000])
    full = [paid for groups, paid in state.items() if len(set(groups)) == n]
    return min(full) if full else -1
    cost = [far] * (1 << n)
    for left in range(1, 1 << n):
        best = 0 if left & (left - 1) == 0 else far
        if best:
            for a, b, mask in tests:
                yes = left & mask
                if yes and yes != left:
                    value = max(a + cost[yes], b + cost[left ^ yes])
                    if value < best:
                        best = value
        cost[left] = best  # viz: keep
    return -1 if cost[-1] >= far else cost[-1]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    tests = []
    for k in range(m):
        a, b, s = data[2 + 3 * k : 5 + 3 * k]
        tests.append((int(a), int(b), int(s[::-1], 2)))
    print(cheapest_search(n, tests))


main()
