import sys


def cook_time(times, needs, ready, s):
    # times[i - 1] is for item i. needs is a list of (a, b). Return (one cook, enough cooks).
    n = len(times)
    near = [[] for _ in range(n + 1)]
    for a, b in needs:
        near[a].append(b)
    finish = [-1] * (n + 1)
    for v in ready:
        finish[v] = 0
    total = 0
    stack = [(s, False)]
    while stack:
        v, done = stack.pop()
        if finish[v] >= 0:
            continue
        if done:
            total += times[v - 1]
            finish[v] = times[v - 1] + max((finish[u] for u in near[v]), default=0)  # viz: make
        else:
            stack.append((v, True))
            stack.extend((u, False) for u in near[v] if finish[u] < 0)
    return sum(t for v, t in enumerate(times, 1) if v not in set(ready)), finish[s]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, k, s = data[0], data[1], data[2], data[3]
    at = 4 + n
    needs = [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(m)]
    print(*cook_time(data[4:at], needs, data[at + 2 * m:at + 2 * m + k], s))


main()
