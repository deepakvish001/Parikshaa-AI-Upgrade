import sys


def reaches(graph, start, goal):
    seen = {start}
    todo = [start]
    while todo:
        x = todo.pop()
        if x == goal:
            return True
        for y in graph.get(x, []):
            if y not in seen:
                seen.add(y)
                todo.append(y)
    return False


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[1]
    graph = {}
    strict = []
    for i in range(m):
        u, v, t = data[2 + 3 * i: 5 + 3 * i]
        graph.setdefault(u, []).append(v)
        if t == 1:
            strict.append((u, v))
        if any(reaches(graph, b, a) for a, b in strict):
            print(i + 1)
            return
    print(0)


main()
