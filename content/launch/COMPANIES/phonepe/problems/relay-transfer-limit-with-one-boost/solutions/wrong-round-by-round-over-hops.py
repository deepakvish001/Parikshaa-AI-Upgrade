import sys


def largest_transfer(n, k, b, source, to, limit):
    # Return (amount, links), or None when no route of at most k links exists.
    out = [[] for _ in range(n + 1)]
    for u, v, c in zip(source, to, limit):
        out[u].append((v, c))

    def fewest(x):
        have = {2}
        for hops in range(1, k + 1):
            step = set(have)
            for u in range(1, n + 1):
                for v, c in out[u]:
                    for used in (0, 1):
                        if 2 * u + used not in have:
                            continue
                        if c >= x:
                            step.add(2 * v + used)
                        elif not used and c + b >= x:
                            step.add(2 * v + 1)
            if 2 * n in step or 2 * n + 1 in step:
                return hops
            have = step
        return None
        dist = [-1] * (2 * n + 2)
        dist[2] = 0
        queue = [2]
        for state in queue:
            u, used = state >> 1, state & 1
            if u == n:
                return dist[state]
            if dist[state] >= k:
                continue
            for v, c in out[u]:
                if c >= x:
                    nxt = 2 * v + used
                elif not used and c + b >= x:
                    nxt = 2 * v + 1
                else:
                    continue
                if dist[nxt] < 0:
                    dist[nxt] = dist[state] + 1
                    queue.append(nxt)
        return None

    links = fewest(1)
    if links is None:
        return None
    low, high = 1, 2 * 10**9
    while low < high:
        mid = (low + high + 1) // 2
        found = fewest(mid)
        if found is None:
            high = mid - 1  # viz: no
        else:
            low, links = mid, found  # viz: yes
    return low, links


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, k, b = d[:4]
    answer = largest_transfer(n, k, b, d[4::3], d[5::3], d[6::3])
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
