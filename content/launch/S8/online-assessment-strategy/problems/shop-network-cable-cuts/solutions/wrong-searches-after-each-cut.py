import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, q = data[0], data[1], data[2]
    cables = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    gone = set()
    for c in data[3 + 2 * m:]:
        gone.add(c - 1)
        near = [[] for _ in range(n + 1)]
        for i, (a, b) in enumerate(cables):
            if i not in gone:
                near[a].append(b)
                near[b].append(a)
        seen = {1}
        todo = [1]
        while todo:
            x = todo.pop()
            for y in near[x]:
                if y not in seen:
                    seen.add(y)
                    todo.append(y)
        print(n - len(seen))


main()
