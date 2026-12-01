import sys

# Wrong: uses need // days, rounded DOWN, so 30 days with a 28-day plan buys only 1 recharge
# and a 5-day need with a 28-day plan buys 0 recharges for free.
data = sys.stdin.buffer.read().split()
k, t = int(data[0]), int(data[1])
plans = [(int(data[2 + 2 * p]), int(data[3 + 2 * p])) for p in range(k)]
pos = 2 + 2 * k
out = []
for _ in range(t):
    budget, need = int(data[pos]), int(data[pos + 1])
    pos += 2
    best = -1
    for price, days in plans:
        cost = (need // days) * price
        if cost <= budget and (best == -1 or cost < best):
            best = cost
    out.append(str(best) if best != -1 else "NONE")
sys.stdout.write("\n".join(out) + "\n")
