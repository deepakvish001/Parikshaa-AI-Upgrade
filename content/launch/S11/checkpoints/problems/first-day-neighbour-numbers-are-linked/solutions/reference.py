import sys


def first_days(n, tunnels, questions):
    # tunnels[i] = (a, b) opens on day i + 1. questions: (l, r, k). Return a list of days.
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    when = [0] * (n + 1)
    for day, (a, b) in enumerate(tunnels, 1):
        while parent[a] != a:
            a = parent[a]
        while parent[b] != b:
            b = parent[b]
        if a != b:
            if size[a] < size[b]:
                a, b = b, a
            parent[b] = a
            when[b] = day
            size[a] += size[b]
    pairs = []
    for i in range(1, n):
        x, y, latest = i, i + 1, 0
        while x != y and (parent[x] != x or parent[y] != y):
            if parent[x] == x or (parent[y] != y and when[y] < when[x]):
                x, y = y, x
            latest = max(latest, when[x])
            x = parent[x]
        if x == y:
            pairs.append((latest, i))  # viz: pair
    pairs.sort()
    # one version per pair, as a big integer: bit i is on when posts i and i + 1 are linked
    versions = [0]
    for _, i in pairs:
        versions.append(versions[-1] | (1 << i))
    answers = []
    for l, r, k in questions:
        need = k - 1
        if need == 0:
            answers.append(0)
            continue
        window = ((1 << (r - l)) - 1)
        low, high = 1, len(pairs) + 1
        while low < high:
            middle = (low + high) // 2
            runs = (versions[middle] >> l) & window
            have = 1
            while have < need and runs:
                step = min(have, need - have)
                runs &= runs >> step
                have += step
            if runs:
                high = middle
            else:
                low = middle + 1
        answers.append(pairs[low - 1][0] if low <= len(pairs) else -1)  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[0], data[1], data[2]
    tunnels = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    at = 3 + 2 * m
    questions = [(data[at + 3 * i], data[at + 1 + 3 * i], data[at + 2 + 3 * i]) for i in range(q)]
    print(*first_days(n, tunnels, questions))


main()
