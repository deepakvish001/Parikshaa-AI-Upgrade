import sys


def distances(near, start):
    far = {start: 0}
    came = {start: 0}
    todo = [start]
    for at in todo:
        for to in near[at]:
            if to not in far:
                far[to] = far[at] + 1
                came[to] = at
                todo.append(to)
    return far, came


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    near = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        p = int(data[i])
        near[i].append(p)
        near[p].append(i)
    at = n + 1
    for _ in range(q):
        a, b, c = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        _, came = distances(near, a)
        path = [b]
        while path[-1] != a:
            path.append(came[path[-1]])
        path.reverse()
        from_c, _ = distances(near, c)
        for minute, camp in enumerate(path):
            if from_c[camp] <= minute:
                print(minute)
                break
        else:
            print(-1)


main()
