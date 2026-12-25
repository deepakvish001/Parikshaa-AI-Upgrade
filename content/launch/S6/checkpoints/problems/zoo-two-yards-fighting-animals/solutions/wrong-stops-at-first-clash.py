import sys


def split_yards(n, fights):
    # fights is a list of (u, v). Return (vet, sunny).
    adj = [[] for _ in range(n + 1)]
    for u, v in fights:
        adj[u].append(v)
        adj[v].append(u)
    side = [-1] * (n + 1)
    vet, sunny = 0, 0
    for s in range(1, n + 1):
        if side[s] >= 0:
            continue
        side[s] = 0
        group = [s]
        count = [1, 0]
        ok = True
        for x in group:
            for y in adj[x]:
                if side[y] < 0:
                    side[y] = 1 - side[x]
                    count[side[y]] += 1
                    group.append(y)  # viz: paint
                elif side[y] == side[x]:
                    ok = False
                    break
            if not ok:
                break
        if ok:
            sunny += max(count)
        else:
            vet += len(group)
    return vet, sunny


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    fights = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(*split_yards(n, fights))


main()
