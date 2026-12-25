import sys

d = sys.stdin.read().split()
mb, mk, bb, bk, q = map(int, d[:5])
paid = []
print("METRO+BUS")
i = 5
for _ in range(q):
    op = d[i]
    i += 1
    if op == "2":
        print(sum(paid))
        continue
    km = int(d[i])
    i += 1
    both = [(mb + mk * km, "METRO"), (bb + bk * km, "BUS")]
    best = both[0] if both[0][0] <= both[1][0] else both[1]
    if op == "1":
        paid.append(best[0])
    else:
        print(best[1], best[0], best[0])
