import sys

# Brute force: walk the ride 1 metre at a time after the first 1500 m and open a new
# kilometre each time a new block of 1000 m starts; count paid waiting minutes one by one.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for i in range(t):
    d, w = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    fare = 30
    for m in range(1501, d + 1):
        if (m - 1501) % 1000 == 0:
            fare += 15
    for minute in range(1, w + 1):
        if minute > 5:
            fare += 1
    out.append(str(fare))
print(" ".join(out))
