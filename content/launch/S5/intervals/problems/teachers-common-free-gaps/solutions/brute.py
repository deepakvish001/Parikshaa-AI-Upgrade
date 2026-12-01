import sys

# Brute force: cut the day at every l and r (and at the day's own ends). A small piece inside the day is
# free when no busy period covers it. Neighbouring free pieces are joined into one window.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    k, s, e = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    busy = []
    for _ in range(k):
        c = int(data[pos])
        pos += 1
        for _ in range(c):
            busy.append((int(data[pos]), int(data[pos + 1])))
            pos += 2
    cuts = sorted(set([s, e] + [x for p in busy for x in p if s <= x <= e]))
    res = []
    for a, b in zip(cuts, cuts[1:]):
        if not any(l <= a and b <= r for l, r in busy):
            if res and res[-1][1] == a:
                res[-1][1] = b
            else:
                res.append([a, b])
    out.append(str(len(res)))
    for a, b in res:
        out.append(f"{a} {b}")
print("\n".join(out))
