import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    near = [set() for _ in range(n + 1)]
    for i in range(m):
        a, b = data[3 + 2 * i], data[4 + 2 * i]
        near[a].add(b)
        near[b].add(a)
    seen = [0]
    plan = []
    done = {1}

    def go():
        if len(done) == n:
            seen[0] += 1
            return seen[0] == k
        for v in range(2, n + 1):
            if v not in done and near[v] & done:
                done.add(v)
                plan.append(v)
                if go():
                    return True
                done.remove(v)
                plan.pop()
        return False

    if go():
        print(*plan)
    else:
        print(-1)


main()
