import sys

t = sys.stdin.read().split()
p = 1
all_books, all_total, all_top = 0, 0, 0
for _ in range(int(t[0])):
    name, k = t[p], int(t[p + 1])
    p += 2
    total, top = 0, 0
    for x in t[p:p + k]:
        v = int(x)
        total += v
        if v > top:
            top = v
    p += k
    print(name, k, total, top)
    all_books += k
    all_total += total
    if top > all_top:
        all_top = top
print("ALL", all_books, all_total, all_top)
