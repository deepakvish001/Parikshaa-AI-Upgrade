import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    for i in range(m):
        a, b, w = int(data[2 + 3 * i]), int(data[3 + 3 * i]), int(data[4 + 3 * i])
        near[a].append((b, w))
        near[b].append((a, w))
    total = 0
    for start in range(1, n + 1):
        seen = {start}
        todo = [(start, 0)]
        for at, last in todo:
            for to, w in near[at]:
                if w > last and to not in seen:
                    seen.add(to)
                    todo.append((to, w))
        total += len(seen) - 1
    print(total)


main()
