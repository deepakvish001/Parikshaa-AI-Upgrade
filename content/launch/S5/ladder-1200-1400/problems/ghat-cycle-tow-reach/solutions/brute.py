import sys

data = sys.stdin.read().split()
n, E, k = int(data[0]), int(data[1]), int(data[2])
h = [int(x) for x in data[3:3 + n]]


def cost(p):
    # least energy to reach point p: sort the climbs up to p, tow the k biggest
    climbs = sorted((h[i + 1] - h[i] for i in range(p) if h[i + 1] > h[i]), reverse=True)
    return sum(climbs[k:])


far = 0
for p in range(n):
    if cost(p) <= E:
        far = p
print(far, cost(n - 1))
