import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    b = data[3:3 + n]
    at = 3 + n
    cables = [data[at + 3 * i:at + 3 * i + 3] for i in range(m)]
    at += 3 * m
    near = [[] for _ in range(n)]
    for u, v, w in cables:
        near[u - 1].append((v - 1, w))
        near[v - 1].append((u - 1, w))
    levels = sorted({0} | {w for u, v, w in cables})
    for i in range(q):
        a, c = data[at + 2 * i] - 1, data[at + 2 * i + 1] - 1
        answer = -1
        for x in levels:
            group = {a}
            stack = [a]
            while stack:
                p = stack.pop()
                for r, w in near[p]:
                    if w <= x and r not in group:
                        group.add(r)
                        stack.append(r)
            if c in group and sum(b[p] for p in group) >= 0:
                answer = x
                break
        print(answer)


main()
