import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, s, t = next(data), next(data), next(data), next(data)
    companies = []
    for _ in range(m):
        p, q = next(data), next(data)
        ups = [next(data) for _ in range(p)]
        downs = [next(data) for _ in range(q)]
        companies.append((ups, downs))

    def rides(start):
        got = {start: 0}
        turn = 0
        while True:
            new = set()
            for ups, downs in companies:
                if any(u in got for u in ups):
                    new.update(v for v in downs if v not in got)
            if not new:
                return got
            turn += 1
            for v in new:
                got[v] = turn

    a, b = rides(s), rides(t)
    both = [(max(a[v], b[v]), v) for v in a if v in b]
    print(*min(both)) if both else print(-1)


main()
