import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    clinic = data[2]
    roads = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    adj = [[] for _ in range(n + 1)]
    for u, v in roads:
        adj[u].append(v)
        adj[v].append(u)

    def labels(gone):
        label = [0] * (n + 1)
        for start in range(1, n + 1):
            if start == gone or label[start]:
                continue
            label[start] = start
            stack = [start]
            while stack:
                for u in adj[stack.pop()]:
                    if u != gone and not label[u]:
                        label[u] = start
                        stack.append(u)
        return label

    before = labels(0)
    risky = []
    for x in range(1, n + 1):
        after = labels(x)
        seen = {}
        for v in range(1, n + 1):
            if v != x and clinic[v - 1] == "C":
                if seen.setdefault(before[v], after[v]) != after[v]:
                    risky.append(x)
                    break
    print(len(risky))
    if risky:
        print(*risky)


main()
