import sys

# Brute force: keep a running total day by day, exactly as the shopkeeper would on paper.
data = sys.stdin.read().split()
n = int(data[0])
total = 0
day = 1
while day <= n:
    total = total + int(data[day])
    day += 1
print(total)
