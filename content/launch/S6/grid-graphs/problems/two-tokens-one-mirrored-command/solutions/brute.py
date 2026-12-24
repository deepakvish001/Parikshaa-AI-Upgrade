import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    g = data[2:]

    def find(ch):
        return [(r, c) for r in range(n) for c in range(m) if g[r][c] == ch][0]

    def move(p, dr, dc):
        a, b = p[0] + dr, p[1] + dc
        if 0 <= a < n and 0 <= b < m and g[a][b] != "#":
            return (a, b)
        return p

    dist = {(find("A"), find("B")): 0}
    changed = True
    while changed:
        changed = False
        for (a, b), d in list(dist.items()):
            for dr, dc in ((-1, 0), (1, 0), (0, -1), (0, 1)):
                pair = (move(a, dr, dc), move(b, dr, -dc))
                if pair not in dist or d + 1 < dist[pair]:
                    dist[pair] = d + 1
                    changed = True
    print(min([d for (a, b), d in dist.items() if a == b], default=-1))


main()
