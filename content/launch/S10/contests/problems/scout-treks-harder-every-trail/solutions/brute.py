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
        seen = {(start, 0)}
        todo = [(start, 0)]
        for at, last in todo:
            for to, w in near[at]:
                if w > last and (to, w) not in seen:
                    seen.add((to, w))
                    todo.append((to, w))
        total += len({camp for camp, _ in todo} - {start})
    print(total)


main()
