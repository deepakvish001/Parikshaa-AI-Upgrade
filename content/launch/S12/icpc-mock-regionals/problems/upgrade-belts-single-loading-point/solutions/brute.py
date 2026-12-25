import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    belts = [data[2 + 3 * j:5 + 3 * j] for j in range(m)]
    for P in [0] + sorted(w for u, v, w in belts):
        out = [[] for _ in range(n + 1)]
        for u, v, w in belts:
            out[u].append(v)
            if w <= P:
                out[v].append(u)
        good = 0
        for start in range(1, n + 1):
            seen = {start}
            stack = [start]
            while stack:
                for y in out[stack.pop()]:
                    if y not in seen:
                        seen.add(y)
                        stack.append(y)
            good += len(seen) == n
        if good:
            print(P, good)
            return
    print(-1)


main()
