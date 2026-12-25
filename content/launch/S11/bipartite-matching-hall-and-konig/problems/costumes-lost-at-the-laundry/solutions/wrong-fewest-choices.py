import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    a, b, k = data[:3]
    adj = [[] for _ in range(a)]
    for i in range(k):
        adj[data[3 + 2 * i] - 1].append(data[4 + 2 * i] - 1)
    owner = {}

    def place(x, seen):
        for y in adj[x]:
            if y not in seen:
                seen.add(y)
                if y not in owner or place(owner[y], seen):
                    owner[y] = x
                    return True
        return False

    if not all(place(x, set()) for x in range(a)):
        print(-1)
        return
    used = len(set(y for row in adj for y in row))
    print(min(min(len(row) for row in adj) - 1, used - a))


sys.setrecursionlimit(10000)
main()
