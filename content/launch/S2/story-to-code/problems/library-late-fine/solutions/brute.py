import sys

# Brute force: walk through the late days one by one, add the rate of each day, then apply the cap.
data = sys.stdin.read().split()
q = int(data[0])
out = []
for i in range(q):
    d, p = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    total = 0
    for day in range(1, d + 1):
        if day <= 7:
            total += 2
        elif day <= 30:
            total += 5
        else:
            total += 10
    out.append(str(min(total, p)))
print(" ".join(out))
