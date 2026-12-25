import sys
d = list(map(int, sys.stdin.read().split()))
n = d[0]
used = set()
for x, y in zip(d[2::2], d[3::2]):
    ok = 0
    for c in (x, y):
        if c not in used:
            used.add(c)
            ok = 1
            break
    print(ok, n - len(used))
