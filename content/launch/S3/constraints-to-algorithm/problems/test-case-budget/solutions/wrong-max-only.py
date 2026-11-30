import sys

# Bug: looks only at the biggest test. The judge runs every test, so the cost is the sum, not the maximum.
data = sys.stdin.read().split()
t = int(data[0])
biggest = max(int(x) for x in data[1:1 + t])
cost = biggest * biggest
print(cost)
print("YES" if cost <= 100000000 else "NO")
