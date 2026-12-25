import sys
d = sys.stdin.read().split()
total = 0
for i in range(int(d[0])):
    kind, runs, times = map(int, d[1 + 3 * i:4 + 3 * i])
    one = runs * 2 if kind >= 3 and runs >= 4 else runs
    got = one * times if kind in (2, 4) else one
    total += got
    print(got)
print("total", total)
