import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rows = data[2:]
    big = 10**9
    dist = {(r, c): 0 if rows[r][c] == "@" else big for r in range(n) for c in range(m) if rows[r][c] != "#"}
    changed = True
    while changed:
        changed = False
        for r, c in dist:
            near = min(dist.get(o, big) for o in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)))
            if near + 1 < dist[(r, c)]:
                dist[(r, c)] = near + 1
                changed = True
    found = sorted((d, r + 1, c + 1) for (r, c), d in dist.items() if rows[r][c] == "T" and d < big)
    if found:
        print(found[0][1], found[0][2], found[0][0])
    else:
        print(-1, -1, -1)


main()
