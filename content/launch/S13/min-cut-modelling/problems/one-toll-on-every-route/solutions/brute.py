import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    out = [[] for _ in range(n + 1)]
    cost = []
    for i in range(m):
        u, v, c = data[2 + 3 * i:5 + 3 * i]
        out[u].append((v, i))
        cost.append(c)
    best = -1
    for mask in range(1 << m):
        total = sum(cost[i] for i in range(m) if mask >> i & 1)
        if best != -1 and total >= best:
            continue
        seen = {(1, 0)}
        todo = [(1, 0)]
        while todo:
            u, paid = todo.pop()
            for v, i in out[u]:
                state = (v, min(2, paid + (mask >> i & 1)))
                if state not in seen:
                    seen.add(state)
                    todo.append(state)
        if (n, 0) not in seen and (n, 2) not in seen:
            best = total
    print(best)


main()
