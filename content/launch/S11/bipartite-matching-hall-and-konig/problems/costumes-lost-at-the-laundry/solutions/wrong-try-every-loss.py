import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    a, b, k = data[:3]
    adj = [[] for _ in range(a)]
    for i in range(k):
        adj[data[3 + 2 * i] - 1].append(data[4 + 2 * i] - 1)

    def dressed(lost):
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

    best = -1
    for t in range(b + 1):
        if all(dressed(set(lost)) for lost in combinations(range(b), t)):
            best = t
        else:
            break
    print(best)


main()
