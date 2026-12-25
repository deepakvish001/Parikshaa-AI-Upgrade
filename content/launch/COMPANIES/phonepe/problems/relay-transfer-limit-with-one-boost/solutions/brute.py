import sys
def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, k, b = d[:4]
    links = [d[4 + 3 * i:7 + 3 * i] for i in range(m)]
    best = None
    def walk(at, seen, limits):
        nonlocal best
        if at == n:
            for j in range(len(limits)):
                amount = min(limits[i] + (b if i == j else 0) for i in range(len(limits)))
                key = (amount, -len(limits))
                if best is None or key > best:
                    best = key
            return
        if len(limits) == k:
            return
        for u, v, c in links:
            if u == at and v not in seen:
                walk(v, seen | {v}, limits + [c])
    walk(1, {1}, [])
    if best is None:
        print(-1)
    else:
        print(best[0], -best[1])
main()
