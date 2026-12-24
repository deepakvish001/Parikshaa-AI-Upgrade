import sys


def roads_to_close(n, roads):
    # roads is a list of pairs (u, v). Return None for no loop, else the good road numbers.
    after = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(roads):
        after[u].append((v, i))
    state = [0] * (n + 1)
    came = [-1] * (n + 1)
    loop = []
    for s in range(1, n + 1):
        if state[s] or loop:
            continue
        state[s] = 1
        stack = [(s, iter(after[s]))]
        while stack and not loop:
            a, rest = stack[-1]
            for b, i in rest:
                if state[b] == 0:
                    state[b] = 1
                    came[b] = i
                    stack.append((b, iter(after[b])))
                    break
                if state[b] == 1:
                    loop.append(i)
                    while a != b:
                        loop.append(came[a])
                        a = roads[came[a]][0]
                    break
            else:
                state[a] = 2
                stack.pop()
    if not loop:
        return None
    start = [0] * (n + 1)
    for u, v in roads:
        start[v] += 1
    ends = [[v for v, i in after[a]] for a in range(n + 1)]
    good = []
    for closed in loop:
        u, v = roads[closed]
        into = start[:]
        into[v] -= 1  # viz: close
        ends[u].remove(v)
        order = [t for t in range(1, n + 1) if into[t] == 0]
        for a in order:
            for b in ends[a]:
                into[b] -= 1
                if into[b] == 0:
                    order.append(b)
        ends[u].append(v)
        if len(order) == n:
            good.append(closed + 1)  # viz: good
    good.sort()
    return good


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    good = roads_to_close(n, roads)
    if good is None:
        print(-1)
    else:
        print(len(good), *good)


main()
