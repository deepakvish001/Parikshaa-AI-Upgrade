import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    after = [[] for _ in range(n + 1)]
    for i in range(m):
        after[int(data[2 + 2 * i])].append(int(data[3 + 2 * i]))

    def reached(start, gone):
        seen = {start}
        todo = [start]
        for a in todo:
            for b in after[a]:
                if b != gone and b not in seen:
                    seen.add(b)
                    todo.append(b)
        return seen

    if n not in reached(1, 0):
        print(-1)
        return
    critical = [v for v in range(2, n) if n not in reached(1, v)]
    critical.sort(key=lambda v: -len(reached(v, 0)))
    print(len(critical), *critical)


main()
