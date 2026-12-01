import sys


def least_total(prices, k):
    # Wrong: sorts once and puts at most one coupon on each of the k biggest bills.
    # A huge bill often deserves two or three coupons, and this never stacks them.
    p = sorted(prices, reverse=True)
    for i in range(min(k, len(p))):
        p[i] //= 2
    return sum(p)


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    prices = [int(x) for x in data[pos:pos + n]]
    pos += n
    out.append(str(least_total(prices, k)))
sys.stdout.write("\n".join(out) + "\n")
