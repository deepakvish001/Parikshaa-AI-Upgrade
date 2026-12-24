import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    first, wasted = -1, 0
    for i in range(1, m + 1):
        a, b = int(data[2 * i]), int(data[2 * i + 1])
        seen = {a}
        todo = [a]
        while todo:
            u = todo.pop()
            for v in near[u]:
                if v not in seen:
                    seen.add(v)
                    todo.append(v)
        if b in seen:
            wasted += 1
            if first == -1:
                first = i
        near[a].append(b)
        near[b].append(a)
    print(first, wasted)


main()
