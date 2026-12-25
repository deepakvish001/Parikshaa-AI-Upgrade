import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    g = data[2:]
    every = [(r, c) for r in range(n) for c in range(m)]
    traps = [(r, c) for r, c in every if g[r][c] == "X"]
    near = {(r, c): min(abs(r - a) + abs(c - b) for a, b in traps) for r, c in every}
    start = [s for s in every if g[s[0]][s[1]] == "S"][0]
    end = [s for s in every if g[s[0]][s[1]] == "E"][0]
    for d in range(n + m, 0, -1):
        if near[start] < d:
            continue
        dist = {start: 0}
        todo = [start]
        for r, c in todo:
            for o in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if o in near and o not in dist and near[o] >= d and g[o[0]][o[1]] != "#":
                    dist[o] = dist[(r, c)] + 1
                    todo.append(o)
        if end in dist:
            print(d, dist[end])
            return
    print(-1, -1)


main()
