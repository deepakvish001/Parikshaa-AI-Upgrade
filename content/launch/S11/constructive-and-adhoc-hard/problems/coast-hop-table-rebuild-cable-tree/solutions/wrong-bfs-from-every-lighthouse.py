import sys


def coast_network(k, d):
    # d is the k x k table. Return the cables as (tower, tower) pairs, or [] when impossible.
    path = [[1]]
    cables = []
    towers = k
    for x in range(1, k):
        dx = d[0][x]
        shared, base = 0, path[0]
        for y in range(1, x):
            s = dx + d[0][y] - d[x][y]
            g = s // 2
            if s % 2 or g < 1 or g >= dx or g >= d[0][y]:
                return []
            if g > shared:
                shared, base = g, path[y]
        walk = base[:shared + 1]
        for h in range(shared + 1, dx + 1):
            if h == dx:
                tower = x + 1
            else:
                towers += 1
                tower = towers
            cables.append((walk[-1], tower))  # viz: cable
            walk.append(tower)
        path.append(walk)
    near = {}
    for a, b in cables:
        near.setdefault(a, []).append(b)
        near.setdefault(b, []).append(a)
    for i in range(k):
        dist = {i + 1: 0}
        queue = [i + 1]
        for a in queue:
            for b in near[a]:
                if b not in dist:
                    dist[b] = dist[a] + 1
                    queue.append(b)
        for j in range(k):
            if dist[j + 1] != d[i][j]:
                return []
    return cables


def main():
    data = list(map(int, sys.stdin.read().split()))
    k = data[0]
    d = [data[1 + i * k:1 + (i + 1) * k] for i in range(k)]
    cables = coast_network(k, d)
    if not cables:
        print("NO")
        return
    print("YES")
    print(len(cables) + 1)
    for a, b in cables:
        print(a, b)


main()
