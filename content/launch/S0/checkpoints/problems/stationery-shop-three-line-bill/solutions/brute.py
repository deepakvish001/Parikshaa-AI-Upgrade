import sys


data = sys.stdin.read().split()
p, q, m = int(data[0]), int(data[1]), int(data[2])
total = 0
for _ in range(q):
    total += p
print("Cost: %d x %d = %d" % (q, p, total))
print("Paid: %d" % m)
print("Change: %d" % (m - total))
