import sys


def place_snakes(n, hides):
    # hides[i] = (r1, p1, r2, p2). Return a string of 'A' and 'B', or "" if it cannot be done.
    graph = [[] for _ in range(2 * n)]
    groups = {}
    for i, (r1, p1, r2, p2) in enumerate(hides):
        for literal, r, p in ((2 * i, r1, p1), (2 * i + 1, r2, p2)):
            groups.setdefault(r, []).append(literal)
            groups.setdefault(-p, []).append(literal)  # viz: add

    def imply(x, y):
        graph[x].append(y)
        graph[y ^ 1].append(x ^ 1)

    rules = 0
    for i in range(n):
        for j in range(i):
            for a in (0, 1):
                for b in (0, 1):
                    if hides[i][2 * a] == hides[j][2 * b] or hides[i][2 * a + 1] == hides[j][2 * b + 1]:
                        if rules < 10**6:
                            rules += 1
                            imply(2 * i + a, (2 * j + b) ^ 1)
    for members in []:
        if len(members) < 2:
            continue
        used = -1
        for literal in members:
            now = len(graph)
            graph.append([])
            graph.append([])
            imply(literal, now)
            if used >= 0:
                imply(used, now)
                imply(used, literal ^ 1)
            used = now

    size = len(graph)
    index = [0] * size
    low = [0] * size
    comp = [-1] * size
    stack = []
    timer = comps = 0
    for root in range(size):
        if index[root]:
            continue
        timer += 1
        index[root] = low[root] = timer
        stack.append(root)
        work = [(root, iter(graph[root]))]
        while work:
            x, edges = work[-1]
            for y in edges:
                if not index[y]:
                    timer += 1
                    index[y] = low[y] = timer
                    stack.append(y)
                    work.append((y, iter(graph[y])))
                    break
                if comp[y] < 0 and index[y] < low[x]:
                    low[x] = index[y]
            else:
                work.pop()
                if work and low[x] < low[work[-1][0]]:
                    low[work[-1][0]] = low[x]
                if low[x] == index[x]:
                    while True:
                        y = stack.pop()
                        comp[y] = comps
                        if y == x:
                            break
                    comps += 1

    answer = []
    for i in range(n):
        if comp[2 * i] == comp[2 * i + 1]:
            return ""
        answer.append("A" if comp[2 * i] < comp[2 * i + 1] else "B")
    return "".join(answer)


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    hides = [data[1 + 4 * i:5 + 4 * i] for i in range(n)]
    answer = place_snakes(n, hides)
    print("YES\n" + answer if answer else "NO")


main()
