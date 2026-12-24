import sys


def main():
    d = iter(map(int, sys.stdin.read().split()))
    n = next(d)
    parts = []
    for _ in range(n):
        t, k, m = next(d), next(d), next(d)
        parts.append((t, k, [next(d) - 1 for _ in range(m)]))
    done = {}
    while len(done) < n:
        pick = None
        for i, (t, k, src) in enumerate(parts):
            if i in done:
                continue
            ready = sorted(done[s] for s in src if s in done)
            if len(ready) >= k:
                end = t + (ready[k - 1] if k else 0)
                if pick is None or end < pick[0]:
                    pick = (end, i)
        if pick is None:
            print(-1)
            return
        done[pick[1]] = pick[0]
    print(max(done.values()))


main()
