import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    w = [0] + data[2:n + 2]
    links = list(zip(data[n + 2::2], data[n + 3::2]))
    best = -1
    for i in range(m):
        for j in range(i, m):
            near = [[] for _ in range(n + 1)]
            for q, (a, b) in enumerate(links):
                if q != i and q != j:
                    near[a].append(b)
                    near[b].append(a)
            seen, crowds = set(), []
            for s in range(1, n + 1):
                if s in seen:
                    continue
                seen.add(s)
                todo, crowd = [s], 0
                while todo:
                    v = todo.pop()
                    crowd += w[v]
                    for x in near[v]:
                        if x not in seen:
                            seen.add(x)
                            todo.append(x)
                crowds.append(crowd)
            if len(crowds) == 2:
                gap = abs(crowds[0] - crowds[1])
                if best < 0 or gap < best:
                    best = gap
    print(best)


main()
