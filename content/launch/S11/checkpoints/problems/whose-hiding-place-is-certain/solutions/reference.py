import sys


def certain_lockers(n, pairs):
    # pairs[i] = (a, b) of member i. Return a list of s numbers, or None if impossible.
    root = list(range(n + 1))

    def find(x):
        while root[x] != x:
            root[x] = root[root[x]]
            x = root[x]
        return x

    for a, b in pairs:
        x, y = find(a), find(b)
        if x != y:
            root[x] = y
    lockers = [0] * (n + 1)
    members = [0] * (n + 1)
    for v in range(1, n + 1):
        lockers[find(v)] += 1
    for a, _ in pairs:
        members[find(a)] += 1
    for v in range(1, n + 1):
        if members[v] > lockers[v]:
            return None
    near = [[] for _ in range(n + 1)]
    degree = [0] * (n + 1)
    for i, (a, b) in enumerate(pairs):
        near[a].append(i)
        degree[a] += 1
        near[b].append(i)
        degree[b] += 1
    answer = [0] * len(pairs)
    done = [False] * len(pairs)
    queue = [v for v in range(1, n + 1) if degree[v] == 1 and members[find(v)] == lockers[find(v)]]
    for v in queue:
        for i in near[v]:
            if not done[i]:
                done[i] = True
                answer[i] = v
                a, b = pairs[i]
                other = a + b - v
                degree[other] -= 1  # viz: take
                if degree[other] == 1:
                    queue.append(other)
                break
    for i, (a, b) in enumerate(pairs):
        if not done[i] and a == b:
            answer[i] = a
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    pairs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(s)]
    answer = certain_lockers(n, pairs)
    if answer is None:
        print(-1)
    else:
        print(*answer)


main()
