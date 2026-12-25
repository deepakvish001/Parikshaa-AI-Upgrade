import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    asks = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(q)]
    pairs = list(itertools.combinations(range(1, n + 1), 2))
    plans = []
    for chosen in itertools.combinations(pairs, n - 1):
        near = [[] for _ in range(n + 1)]
        for a, b in chosen:
            near[a].append(b)
            near[b].append(a)
        seen = {1}
        stack = [1]
        while stack:
            u = stack.pop()
            for v in near[u]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        if len(seen) == n:
            plans.append(near)
    memo = {}
    for s, t in asks:
        if (s, t) not in memo:
            total = 0
            for near in plans:
                stack = [s]
                found = False
                while stack:
                    u = stack.pop()
                    if u == t:
                        found = True
                        break
                    stack.extend(v for v in near[u] if v > u)
                total += found
            memo[(s, t)] = total
        print(memo[(s, t)] % 1000000007)


import itertools
main()
