import sys
from bisect import bisect_left


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    files = sorted((data[i + 1], int(data[i])) for i in range(2, len(data), 2))
    paths = [p for p, _ in files]
    before = [0]
    for _, size in files:
        before.append(before[-1] + size)
    rows = []
    seen = set()
    for path in paths:
        parts = path.split("/")
        for d in range(1, len(parts) + 1):
            name = "/".join(parts[:d])
            if name in seen:
                continue
            seen.add(name)
            # every label that starts with these letters, "ab" too for "a"
            lo = bisect_left(paths, name)
            hi = bisect_left(paths, name + "{")
            rows.append((before[lo] - before[hi], hi - lo, name))
    print(before[-1])
    for total, _, name in sorted(rows)[:k]:
        print(name, -total)


main()
