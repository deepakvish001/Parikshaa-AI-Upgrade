import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    v = data[1:n + 1]
    near = [[] for _ in range(n)]
    for k in range(n - 1):
        a, b, w = data[n + 1 + 3 * k:n + 4 + 3 * k]
        near[a - 1].append((b - 1, w))
        near[b - 1].append((a - 1, w))
    answer = []
    for start in range(n):
        best = v[start]
        stack = [(start, -1, v[start])]
        while stack:
            u, came, score = stack.pop()
            best = max(best, score)
            for x, w in near[u]:
                if x != came:
                    stack.append((x, u, score - w + v[x]))
        answer.append(best)
    print(*answer)


main()
