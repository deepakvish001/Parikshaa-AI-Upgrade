import sys


def must_pass(n, doors):
    # doors is a list of pairs. Return the unavoidable rooms in walking order, or [] if room n is cut off.
    adj = [[] for _ in range(n + 1)]
    for a, b in doors:
        adj[a].append(b)
        adj[b].append(a)

    def search(start):
        d = [-1] * (n + 1)
        d[start] = 0
        queue = [start]
        for u in queue:
            for v in adj[u]:
                if d[v] < 0:
                    d[v] = d[u] + 1
                    queue.append(v)
        return d

    one, last = search(1), search(n)
    total = one[n]
    if total < 0:
        return []
    count = [0] * (total + 1)
    room = [0] * (total + 1)
    for u in range(1, n + 1):
        if 0 <= one[u] <= total:
            count[one[u]] += 1  # viz: on
            room[one[u]] = u
    return [n if i == total else room[i] for i in range(total + 1) if count[i] == 1 or i == total]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    doors = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    rooms = must_pass(n, doors)
    if not rooms:
        print(-1)
    else:
        print(len(rooms))
        print(*rooms)


main()
