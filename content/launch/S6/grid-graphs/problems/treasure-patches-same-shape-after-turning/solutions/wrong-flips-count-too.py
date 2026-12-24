import sys


def patch_shapes(rows):
    # rows is a list of n strings of # and . . Return (shapes, most).
    n, m = len(rows), len(rows[0])
    cells = "".join(rows)
    seen = [ch != "#" for ch in cells]
    groups = {}
    for start in range(n * m):
        if seen[start]:
            continue
        seen[start] = True
        patch = [start]
        for v in patch:
            r, c = divmod(v, m)
            for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= a < n and 0 <= b < m and not seen[a * m + b]:
                    seen[a * m + b] = True
                    patch.append(a * m + b)  # viz: grow
        points = [divmod(v, m) for v in patch]
        forms = []
        for _ in range(4):
            low_r = min(r for r, c in points)
            low_c = min(c for r, c in points)
            forms.append(tuple(sorted((r - low_r) * 1000000 + c - low_c for r, c in points)))
            points = [(c, -r) for r, c in points]
        points = [(r, -c) for r, c in points]
        for _ in range(4):
            low_r = min(r for r, c in points)
            low_c = min(c for r, c in points)
            forms.append(tuple(sorted((r - low_r) * 1000000 + c - low_c for r, c in points)))
            points = [(c, -r) for r, c in points]
        name = min(forms)
        groups[name] = groups.get(name, 0) + 1
    return len(groups), max(groups.values(), default=0)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*patch_shapes(data[2:2 + n]))


main()
