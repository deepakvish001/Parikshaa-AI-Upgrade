import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    base = 3 + 2 * m
    for j in range(q):
        a, b = data[base + 2 * j:base + 2 * j + 2]
        near = [[] for _ in range(n + 1)]
        seen = {(a, 1)}
        answer = -1
        for day in range(1, m + 1):
            u, v = data[1 + 2 * day], data[2 + 2 * day]
            near[u].append(v)
            near[v].append(u)
            # only the new tunnel can bring something new
            todo = [(y, 1 - on) for x, y in ((u, v), (v, u)) for on in (0, 1) if (x, on) in seen]
            while todo:
                state = todo.pop()
                if state not in seen:
                    seen.add(state)
                    todo += [(y, 1 - state[1]) for y in near[state[0]]]
            if (b, 0) in seen:
                answer = day
                break
        print(answer)


main()
