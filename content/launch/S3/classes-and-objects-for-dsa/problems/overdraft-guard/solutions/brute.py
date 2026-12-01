import sys

# Plainly correct: a list of balances and the rule written out in full.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
bal = [0] * (n + 1)
rejected = 0
for j in range(q):
    op, i, x = data[2 + 3 * j], int(data[3 + 3 * j]), int(data[4 + 3 * j])
    if op == "dep":
        bal[i] = bal[i] + x
    else:
        if bal[i] - x < 0:
            rejected = rejected + 1
        else:
            bal[i] = bal[i] - x
print(" ".join(str(b) for b in bal[1:]))
print(rejected)
