import sys


def main():
    data = sys.stdin.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    rows = data[3:]
    name = {(r, c): r * m + c for r in range(n) for c in range(m) if rows[r][c] == "o"}
    changed = True
    while changed:
        changed = False
        for r, c in name:
            for a, b in name if len(name) < 9 else [(r + x, c + y) for x in (-1, 0, 1) for y in (-1, 0, 1)]:
                if (a, b) in name and abs(a - r) <= 1 and abs(b - c) <= 1 and name[(a, b)] < name[(r, c)]:
                    name[(r, c)] = name[(a, b)]
                    changed = True
    values = list(name.values())
    print(sum(1 for v in set(values) if values.count(v) >= k))


main()
