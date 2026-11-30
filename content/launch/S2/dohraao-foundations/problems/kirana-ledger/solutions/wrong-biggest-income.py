import sys

# Wrong: tracks the biggest "+" entry (money coming in) instead of the biggest "-" entry (money spent).
data = sys.stdin.buffer.read().decode().split()
n = int(data[0])
balance = 0
best, best_item = 0, "NONE"
for k in range(n):
    sign, amount, item = data[1 + 3 * k], int(data[2 + 3 * k]), data[3 + 3 * k]
    balance += amount if sign == "+" else -amount
    if sign == "+" and amount > best:
        best, best_item = amount, item
print(balance)
print(best_item)
