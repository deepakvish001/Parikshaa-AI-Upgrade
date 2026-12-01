import sys

# Brute force: walk the ride one km at a time and add the price of that km.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    km = int(data[k])
    cost = 30
    for step in range(3, km + 1):
        if step <= 10:
            cost += 15
        else:
            cost += 12
    out.append(str(cost))
print("\n".join(out))
