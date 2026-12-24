import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    out = {}
    for i in range(m):
        u, v, a = data[3 + 3 * i:6 + 3 * i]
        out.setdefault(u, []).append((v, a))
    level = [(1, ())]
    seen = set(level)
    steps = 0
    while level:
        if any(city == n for city, past in level):
            print(steps)
            return
        fresh = []
        for city, past in level:
            for v, a in out.get(city, []):
                if len(past) == k and past.count(a) == k:
                    continue
                state = (v, (past + (a,))[-k:])
                if state not in seen:
                    seen.add(state)
                    fresh.append(state)
        level = fresh
        steps += 1
    print(-1)


main()
