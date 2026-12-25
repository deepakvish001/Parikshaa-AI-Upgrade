import sys

data = sys.stdin.read().split()
n, rise, cap = int(data[0]), int(data[1]), int(data[2])
total = 0
kept = []
for i in range(n):
    name, price = data[3 + 2 * i], int(data[4 + 2 * i])
    total += price
    if price + rise <= cap:
        kept.append(f"{name} {price + rise}")
for row in kept or ["empty"]:
    print(row)
print("old", total)
