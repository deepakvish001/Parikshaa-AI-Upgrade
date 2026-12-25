import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, r = data[:3]
    near = [[] for _ in range(n + 1)]
    at = 3
    for i in range(2, n + 1):
        p, w = data[at], data[at + 1]
        at += 2
        near[i].append((p, w))
        near[p].append((i, w))
    for _ in range(q):
        a, b = data[at], data[at + 1]
        at += 2
        stack = [(a, 0, [0])]
        while stack:
            u, back, marks = stack.pop()
            if u == b:
                break
            for v, w in near[u]:
                if v != back:
                    stack.append((v, u, marks + [marks[-1] + w]))
        best = [0]
        for i in range(1, len(marks)):
            best.append(min(best[j] + 1 for j in range(i) if marks[i] - marks[j] <= r))
        print(max(0, best[-1] - 1))


main()
