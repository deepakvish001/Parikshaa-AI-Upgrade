# bug: forgets that the tank holds only k litres and pays the lowest price seen so far for every km,
# as if all the petrol for the trip could be bought at the cheapest early pump
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
c = [int(v) for v in data[2:2 + n]]
total = 0
low = None
for t in range(n):
    low = c[t] if low is None else min(low, c[t])
    total += low
print(total)
