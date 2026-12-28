import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, near, least = [int(x) for x in data[at:at + 4]]
        at += 4
        rows = data[at:at + H]
        at += H
        mark = {(r, c): r * W + c for r in range(H) for c in range(W) if rows[r][c] == "1"}
        changed = True
        while changed:
            changed = False
            for r, c in mark:
                for dr in (-1, 0, 1):
                    for dc in (-1, 0, 1):
                        if near == 4 and dr != 0 and dc != 0:
                            continue
                        other = mark.get((r + dr, c + dc))
                        if other is not None and other < mark[(r, c)]:
                            mark[(r, c)] = other
                            changed = True
        groups = {}
        for place, m in mark.items():
            groups.setdefault(m, []).append(place)
        left = [(-len(g), min(g), g) for g in groups.values() if len(g) >= least]
        left.sort()
        final = [[0] * W for _ in range(H)]
        for number, (_, _, g) in enumerate(left, 1):
            for r, c in g:
                final[r][c] = number
        print(*[len(left)] + [-x[0] for x in left])
        for row in final:
            print(*row)


main()
