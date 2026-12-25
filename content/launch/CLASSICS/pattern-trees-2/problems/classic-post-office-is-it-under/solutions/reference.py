import sys


def office_inside(n, parent, queries):
    # parent[i] is the parent of office i, for i = 2..n. Return "YES" or "NO" for each (u, v).
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[parent[i]].append(i)
    enter = [0] * (n + 1)
    leave = [0] * (n + 1)
    clock = 0
    stack = [1]
    while stack:
        x = stack.pop()
        if x > 0:
            clock += 1
            enter[x] = clock  # viz: enter
            stack.append(-x)
            stack.extend(kids[x])
        else:
            leave[-x] = clock
    answers = []
    for u, v in queries:
        answers.append("YES" if enter[u] <= enter[v] <= leave[u] else "NO")  # viz: ask
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = [0, 0] + [int(x) for x in data[2:n + 1]]
    rest = iter(map(int, data[n + 1:]))
    queries = list(zip(rest, rest))
    print("\n".join(office_inside(n, parent, queries)))


main()
