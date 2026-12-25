import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    out, into = [[] for _ in range(n + 3)], [[] for _ in range(n + 3)]
    people = [0] * (n + 3)
    for i in range(n):
        a, b, w = data[3 * i + 1:3 * i + 4]
        people[i + 3] = w
        for x, y in ((a, i + 3), (i + 3, b)):
            out[x].append(y)
            into[y].append(x)
    for start in range(3, n + 3):
        related = {start}
        for near in (out, into):
            seen, todo = {start}, [start]
            while todo:
                for x in near[todo.pop()]:
                    if x not in seen:
                        seen.add(x)
                        todo.append(x)
            related |= seen
        print(sum(people[v] for v in range(3, n + 3) if v not in related))


main()
