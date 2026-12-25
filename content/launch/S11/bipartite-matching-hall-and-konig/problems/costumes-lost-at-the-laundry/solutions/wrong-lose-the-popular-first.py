import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    a, b, k = data[:3]
    adj = [[] for _ in range(a)]
    fans = [0] * b
    for i in range(k):
        x, y = data[3 + 2 * i] - 1, data[4 + 2 * i] - 1
        adj[x].append(y)
        fans[y] += 1
    lost = set()

    def dressed():
        owner = {}

        def place(x, seen):
            for y in adj[x]:
                if y not in lost and y not in seen:
                    seen.add(y)
                    if y not in owner or place(owner[y], seen):
                        owner[y] = x
                        return True
            return False

        return all(place(x, set()) for x in range(a))

    t = -1
    for y in sorted(range(b), key=lambda y: -fans[y]) + [None]:
        if not dressed():
            break
        t += 1
        if y is None:
            break
        lost.add(y)
    print(t)


sys.setrecursionlimit(10000)
main()
