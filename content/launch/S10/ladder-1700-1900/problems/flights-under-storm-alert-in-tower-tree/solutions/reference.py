import sys


def alerted_flights(n, boss, flights, events):
    # boss[i] is the boss of tower i for i = 2..n. flights[i-1] is tower i's load.
    size = [1] * (n + 1)
    for i in range(n, 1, -1):
        size[boss[i]] += size[i]
    start = [0] * (n + 1)
    free = [0] * (n + 1)
    free[1] = 1
    for i in range(2, n + 1):
        p = boss[i]
        start[i] = free[p]
        free[p] += size[i]
        free[i] = start[i] + 1
    base = 1
    while base < n:
        base *= 2
    total = [0] * (2 * base)
    seen = [0] * (2 * base)
    cover = [0] * (2 * base)
    for i in range(1, n + 1):
        total[base + start[i]] = flights[i - 1]
    for x in range(base - 1, 0, -1):
        total[x] = total[2 * x] + total[2 * x + 1]

    def pull(x):
        if cover[x]:
            seen[x] = total[x]
        elif x < base:
            seen[x] = seen[2 * x] + seen[2 * x + 1]
        else:
            seen[x] = 0

    def climb(x):
        x >>= 1
        while x:
            pull(x)
            x >>= 1

    def add(low, high, step):
        a, b = low + base, high + base
        left, right = a, b - 1
        while a < b:
            if a & 1:
                cover[a] += step
                pull(a)
                a += 1
            if b & 1:
                b -= 1
                cover[b] += step
                pull(b)
            a >>= 1
            b >>= 1
        climb(left)
        climb(right)

    on = [False] * (n + 1)
    answers = []
    for event in events:
        v = event[1]
        if event[0] == 1:
            on[v] = not on[v]
            add(start[v], start[v] + size[v], 1 if on[v] else -1)
        else:
            x = base + start[v]
            delta = event[2] - total[x]
            y = x
            while y:
                total[y] += delta
                y >>= 1
            pull(x)
            climb(x)
        answers.append(seen[1])  # viz: event
    return answers


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n, q = next(d), next(d)
    boss = [0, 0] + [next(d) for _ in range(n - 1)]
    flights = [next(d) for _ in range(n)]
    events = []
    for _ in range(q):
        kind, v = next(d), next(d)
        events.append((kind, v, next(d)) if kind == 2 else (kind, v))
    print("\n".join(map(str, alerted_flights(n, boss, flights, events))))


main()
