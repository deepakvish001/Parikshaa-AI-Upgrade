import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        c = data[at + 1:at + 1 + n]
        e = data[at + 1 + n:at + 1 + 2 * n]
        at += 1 + 2 * n
        start = tuple(p + 1 for p in range(n) for _ in range(c[p]))
        goal = tuple(p + 1 for p in range(n) for _ in range(e[p]))
        paths = {start: []}
        layer = [start]
        while layer and goal not in paths:
            later = []
            for state in layer:
                for i in range(len(state)):
                    for j in range(len(state)):
                        if state[i] >= state[j]:
                            continue
                        row = list(state)
                        row[i] += 1
                        row[j] -= 1
                        row = tuple(sorted(row))
                        if row not in paths:
                            paths[row] = paths[state] + [(state[i], state[j], 1)]
                            later.append(row)
            layer = later
        if goal not in paths:
            print(-1)
            continue
        print(len(paths[goal]), len(paths[goal]))
        for line in paths[goal]:
            print(*line)


main()
