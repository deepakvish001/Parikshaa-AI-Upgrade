import sys

# Brute force check: for every customer try every plan, with the round-up done the slow and
# obvious way: divide, and if some days are still missing, buy one more recharge.
data = sys.stdin.read().split()
k, t = int(data[0]), int(data[1])
plans = [(int(data[2 + 2 * p]), int(data[3 + 2 * p])) for p in range(k)]
pos = 2 + 2 * k
out = []
for _ in range(t):
    budget, need = int(data[pos]), int(data[pos + 1])
    pos += 2
    fits = []
    for price, days in plans:
        times = need // days
        if times * days < need:
            times += 1
        cost = times * price
        if cost <= budget:
            fits.append(cost)
    out.append(str(min(fits)) if fits else "NONE")
print("\n".join(out))
