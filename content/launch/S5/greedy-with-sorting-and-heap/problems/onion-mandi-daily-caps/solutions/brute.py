import sys

# Brute force: dynamic programming over the bags in stock.
# best[h] = the most money we can have made so far while holding h bags.
# Each day, try every change of stock from -cap to +cap. Only for small caps.


def best_profit(price, cap):
    top = sum(cap)
    NEG = float("-inf")
    best = [NEG] * (top + 1)
    best[0] = 0
    for p, c in zip(price, cap):
        nxt = [NEG] * (top + 1)
        for h in range(top + 1):
            if best[h] == NEG:
                continue
            for d in range(-c, c + 1):  # d > 0: buy d bags, d < 0: sell -d bags
                if 0 <= h + d <= top:
                    nxt[h + d] = max(nxt[h + d], best[h] - d * p)
        best = nxt
    return max(best)


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    price = [int(x) for x in data[pos:pos + n]]
    pos += n
    cap = [int(x) for x in data[pos:pos + n]]
    pos += n
    out.append(str(best_profit(price, cap)))
print("\n".join(out))
