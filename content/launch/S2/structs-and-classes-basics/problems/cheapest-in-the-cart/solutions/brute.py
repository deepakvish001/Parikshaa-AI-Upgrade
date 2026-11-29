import sys

# Brute force: find the lowest price in one pass, then walk again and print the first item with it.
data = sys.stdin.read().split()
n = int(data[0])
names = data[1::2][:n]
price = [int(x) for x in data[2::2][:n]]
low = min(price)
for k in range(n):
    if price[k] == low:
        print(names[k], price[k])
        break
