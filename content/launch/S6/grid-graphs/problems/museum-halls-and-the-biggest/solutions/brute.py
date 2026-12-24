import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rows = data[2:]
    name = {(r, c): r * m + c for r in range(n) for c in range(m) if rows[r][c] == "."}
    changed = True
    while changed:
        changed = False
        for r, c in name:
            for other in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if other in name and name[other] < name[(r, c)]:
                    name[(r, c)] = name[other]
                    changed = True
    sizes = {}
    for value in name.values():
        sizes[value] = sizes.get(value, 0) + 1
    print(len(sizes), max(sizes.values(), default=0))


main()
