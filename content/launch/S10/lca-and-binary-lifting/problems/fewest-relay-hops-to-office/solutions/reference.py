import sys


def fewest_hops(n, parent, reach, requests):
    # reach[i] is range[i], the range of pole i. requests holds (u, v). Return a list of numbers.
    levels = n.bit_length()
    depth = [0] * (n + 1)
    for i in range(2, n + 1):
        depth[i] = depth[parent[i]] + 1
    top = [depth[i] - reach[i] if depth[i] > reach[i] else 0 for i in range(n + 1)]
    up = [[1, 1] + parent[2:]]
    best = [[top[i] * 65536 + i for i in range(n + 1)]]
    for k in range(1, levels):
        jump, small = up[-1], best[-1]
        up.append([jump[p] for p in jump])
        best.append([a if a < small[p] else small[p] for a, p in zip(small, jump)])
    step = [0] * (n + 1)
    for i in range(1, n + 1):
        x, key = i, 1 << 62
        count = min(reach[i], depth[i]) + 1
        for k in range(levels):
            if count >> k & 1:
                key = min(key, best[k][x])
                x = up[k][x]
        step[i] = key & 65535
    hop = [step]
    for k in range(1, levels):
        prev = hop[-1]
        hop.append([prev[p] for p in prev])
    answers = []
    for u, v in requests:
        goal = depth[v]
        if u == v:
            answers.append(0)
            continue
        if top[u] <= goal:
            answers.append(1)  # viz: direct
            continue
        x, done = u, 0
        for k in range(levels - 1, -1, -1):
            y = hop[k][x]
            if top[y] > goal:
                x, done = y, done + (1 << k)  # viz: jump
        answers.append(done + 2 if top[step[x]] <= goal else -1)  # viz: finish
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    at = n + 1 if n > 1 else 2
    reach = [0] + data[at:at + n]
    at += n
    rest = data[at:]
    requests = list(zip(rest[0::2], rest[1::2]))
    print("\n".join(map(str, fewest_hops(n, parent, reach, requests))))


main()
