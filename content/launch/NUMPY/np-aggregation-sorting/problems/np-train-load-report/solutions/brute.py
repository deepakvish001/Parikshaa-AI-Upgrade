import sys

d = [int(x) for x in sys.stdin.read().split()]
p = 1
for _ in range(d[0]):
    n = d[p]
    km = d[p + 1:p + 1 + n]
    on = d[p + 1 + n:p + 1 + 2 * n]
    off = d[p + 1 + 2 * n:p + 1 + 3 * n]
    p += 1 + 3 * n
    people = 0
    load = []
    gap = []
    work = 0
    for i in range(n):
        if i > 0:
            gap.append(km[i] - km[i - 1])
            work += people * (km[i] - km[i - 1])
        people += on[i] - off[i]
        load.append(people)
    print(*load)
    print(*gap)
    print(work)
