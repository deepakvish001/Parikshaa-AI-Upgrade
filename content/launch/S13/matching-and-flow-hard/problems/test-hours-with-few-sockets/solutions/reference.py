import sys


def plan_tests(a, b, k, tests):
    # tests: list of (chemist, machine), numbered from 1. Return (hours, list of hours).
    total = len(tests)
    nodes = a + b
    ends = [(u - 1, a + v - 1) for u, v in tests]
    load = [0] * nodes
    for u, v in ends:
        load[u] += 1
        load[v] += 1
    hours = max(max(load), (total + k - 1) // k)
    at = [[-2] + [-1] * hours for _ in range(nodes)]  # the test of a node in an hour
    hour = [0] * total
    size = [0] * (hours + 1)

    def chain(node, p, q):
        path = []
        t = at[node][p]
        while t >= 0:
            path.append(t)
            node = ends[t][0] + ends[t][1] - node
            p, q = q, p
            t = at[node][p]
        return path

    def turn(path, p, q):
        for t in path:
            u, v = ends[t]
            at[u][hour[t]] = at[v][hour[t]] = -1
            size[hour[t]] -= 1
        for t in path:
            u, v = ends[t]
            hour[t] = p + q - hour[t]
            at[u][hour[t]] = at[v][hour[t]] = t
            size[hour[t]] += 1

    p = q = 1
    for i in range(total):
        u, v = ends[i]
        p = at[u].index(-1)
        q = at[v].index(-1)
        if at[v][p] != -1:
            turn(chain(v, p, q), p, q)
        hour[i] = p
        at[u][p] = at[v][p] = i
        size[p] += 1  # viz: place
    q = 1
    for p in range(1, hours + 1):
        while size[p] > k:
            while size[q] >= k:
                q += 1
            for node in range(nodes):
                if at[node][p] >= 0 and at[node][q] == -1:
                    path = chain(node, p, q)
                    if len(path) % 2 == 1:
                        turn(path, p, q)  # viz: move
                        if size[p] == k or size[q] == k:
                            break
    return hours, hour


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    a, b, e, k = data[:4]
    tests = list(zip(data[4::2], data[5::2]))
    hours, hour = plan_tests(a, b, k, tests)
    print(hours)
    print(*hour)


main()
