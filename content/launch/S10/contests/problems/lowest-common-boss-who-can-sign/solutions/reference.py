import sys


def lowest_signers(n, boss, limit, requests):
    # boss[i] is the boss of agent i (boss[1] = 0); limit[i] is agent i's limit.
    # requests is a list of (a, b, x). Return the list of answers.
    LOG = n.bit_length()
    far = 10 ** 9
    up = [boss[: n + 1]]
    best = [[far] + limit[1 : n + 1]]
    for j in range(1, LOG):
        u, m = up[-1], best[-1]
        up.append([u[u[v]] for v in range(n + 1)])
        best.append([m[v] if m[v] >= m[u[v]] else m[u[v]] for v in range(n + 1)])
    depth = [0] * (n + 1)
    for v in range(2, n + 1):
        depth[v] = depth[boss[v]] + 1
    answers = []
    for a, b, x in requests:
        if depth[a] < depth[b]:
            a, b = b, a
        gap = depth[a] - depth[b]
        j = 0
        while gap:
            if gap & 1:
                a = up[j][a]
            gap >>= 1
            j += 1
        if a != b:
            for j in range(LOG - 1, -1, -1):
                if up[j][a] != up[j][b]:
                    a, b = up[j][a], up[j][b]
            a = up[0][a]
        for j in range(LOG - 1, -1, -1):
            if best[j][a] < x:
                a = up[j][a]  # viz: jump
        answers.append(a if a else -1)  # viz: answer
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    limit = [0] + [next(data) for _ in range(n)]
    boss = [0, 0] + [next(data) for _ in range(n - 1)]
    requests = [(next(data), next(data), next(data)) for _ in range(q)]
    print("\n".join(map(str, lowest_signers(n, boss, limit, requests))))


main()
