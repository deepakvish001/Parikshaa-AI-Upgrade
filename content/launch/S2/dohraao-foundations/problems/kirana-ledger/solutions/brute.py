import sys

# Brute force: first find the biggest spend amount by a full pass, then walk again to find the first item with that amount.
data = sys.stdin.read().split()
n = int(data[0])
rows = [(data[1 + 3 * k], int(data[2 + 3 * k]), data[3 + 3 * k]) for k in range(n)]
balance = 0
for sign, amount, item in rows:
    if sign == "+":
        balance = balance + amount
    else:
        balance = balance - amount
spends = [amount for sign, amount, item in rows if sign == "-"]
answer = "NONE"
if spends:
    top = max(spends)
    for sign, amount, item in rows:
        if sign == "-" and amount == top:
            answer = item
            break
print(balance)
print(answer)
