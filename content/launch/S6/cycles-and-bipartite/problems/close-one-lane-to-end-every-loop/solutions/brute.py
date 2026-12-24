import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lanes = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]

    def loops(skip):
        near = [[] for _ in range(n + 1)]
        for i, (u, v) in enumerate(lanes):
            if i != skip:
                near[u].append(v)
        for s in range(1, n + 1):
            seen = set()
            todo = list(near[s])
            while todo:
                x = todo.pop()
                if x == s:
                    return True
                if x not in seen:
                    seen.add(x)
                    todo.extend(near[x])
        return False

    if not loops(-1):
        print(0)
        return
    for i in range(m):
        if not loops(i):
            print(i + 1)
            return
    print(-1)


main()
