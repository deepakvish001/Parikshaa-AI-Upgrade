import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    after = [[] for _ in range(n + 1)]
    for i, (u, v) in enumerate(roads):
        after[u].append((v, i))

    def acyclic(closed):
        into = [0] * (n + 1)
        for i, (u, v) in enumerate(roads):
            if i != closed:
                into[v] += 1
        order = [t for t in range(1, n + 1) if into[t] == 0]
        for a in order:
            for b, i in after[a]:
                if i != closed:
                    into[b] -= 1
                    if into[b] == 0:
                        order.append(b)
        return len(order) == n

    if acyclic(-1):
        print(-1)
        return
    good = [i + 1 for i in range(m) if acyclic(i)]
    print(len(good), *good)


main()
