import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    r = [0] + [int(x) for x in data[1:n + 1]]
    near = [[] for _ in range(n + 1)]
    for k in range(n + 1, len(data), 3):
        u, v, w = int(data[k]), int(data[k + 1]), int(data[k + 2])
        near[u].append((v, w))
        near[v].append((u, w))
    count = 0
    for s in range(1, n + 1):
        stack = [(s, 0, 0)]
        while stack:
            at, back, d = stack.pop()
            if at > s and d <= r[s] and d <= r[at]:
                count += 1
            for to, w in near[at]:
                if to != back:
                    stack.append((to, at, d + w))
    print(count)


main()
