import sys

# Brute force: first count the negative balances in one loop, then build a new list
# where every negative balance is replaced by 0.
data = sys.stdin.read().split()
n = int(data[0])
balances = [int(x) for x in data[1:1 + n]]
count = 0
for b in balances:
    if b < 0:
        count += 1
cleaned = []
for b in balances:
    if b < 0:
        cleaned.append(0)
    else:
        cleaned.append(b)
print(count)
print(" ".join(map(str, cleaned)))
