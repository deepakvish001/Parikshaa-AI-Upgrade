import sys


def fewest_hops(n, links):
    # links is a list of (u, v, t). Return the fewest hops from 1 to n, or -1.
    near = [[] for _ in range(n + 1)]
    for u, v, t in links:
        near[u].append((v, t))
        near[v].append((u, t))
    dist = [-1] * (2 * n + 2)
    dist[2] = 0
    queue = [2]
    came = {2: 0}
    for at, state in enumerate(queue):
        here, last = divmod(state, 2)  # viz: take
        if here == n:
            return dist[state]
        for other, t in near[here]:
            nxt = 2 * other + t
            if not (last and t) and dist[nxt] < 0 and other != came[state]:
                came[nxt] = here
                dist[nxt] = dist[state] + 1
                queue.append(nxt)
    return -1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    values = list(map(int, data[2:]))
    links = list(zip(values[0::3], values[1::3], values[2::3]))
    print(fewest_hops(n, links))


main()
