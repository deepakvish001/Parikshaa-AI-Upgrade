import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    g = data[2:2 + n]
    tag = {(r, c): r * m + c for r in range(n) for c in range(m)}

    def around(r, c):
        return [o for o in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if o in tag]

    changed = True
    while changed:
        changed = False
        for r, c in tag:
            for a, b in around(r, c):
                if g[a][b] == g[r][c] and tag[(a, b)] < tag[(r, c)]:
                    tag[(r, c)] = tag[(a, b)]
                    changed = True
    best = None
    for room in sorted(set(tag.values())):
        near = set()
        for r, c in tag:
            if tag[(r, c)] == room:
                near.update(tag[o] for o in around(r, c) if tag[o] != room)
        if best is None or len(near) > best[1]:
            best = (room, len(near))
    print(best[0] // m + 1, best[0] % m + 1, best[1])


main()
