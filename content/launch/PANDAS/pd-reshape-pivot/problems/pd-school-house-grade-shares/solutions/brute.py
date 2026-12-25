import sys
d = iter(sys.stdin.read().split())
for _ in range(int(next(d))):
    n = int(next(d))
    g = int(next(d))
    scale = [next(d) for _ in range(g)]
    size = {}
    seen = {}
    for _ in range(n):
        h = next(d)
        grade = next(d)
        size[h] = size.get(h, 0) + 1
        seen[(h, grade)] = seen.get((h, grade), 0) + 1
    print(len(size))
    for h in sorted(size):
        print(h, *["%.1f" % (seen.get((h, x), 0) / size[h] * 100) for x in scale])
