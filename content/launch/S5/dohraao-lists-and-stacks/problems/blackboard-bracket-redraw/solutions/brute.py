import sys

# Brute force: try every set of brackets to redraw (2^n sets) and keep the cheapest one that gives
# a balanced string. Only for short strings: the brute groups have length at most 14.
data = sys.stdin.read().split()
t = int(data[0])
out = []
pos = 1
for _ in range(t):
    a, b, s = int(data[pos]), int(data[pos + 1]), data[pos + 2]
    pos += 3
    n = len(s)
    best = -1
    for mask in range(1 << n):
        depth, cost, ok = 0, 0, True
        for i in range(n):
            ch = s[i]
            if mask >> i & 1:
                cost += a if ch == "(" else b
                ch = ")" if ch == "(" else "("
            depth += 1 if ch == "(" else -1
            if depth < 0:
                ok = False
                break
        if ok and depth == 0 and (best == -1 or cost < best):
            best = cost
    out.append(str(best))
print("\n".join(out))
