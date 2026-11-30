import sys

# Bug: no guard. Every withdrawal goes through, so balances go negative and nothing is ever rejected.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
bal = [0] * (n + 1)
for j in range(q):
    op, i, x = data[2 + 3 * j], int(data[3 + 3 * j]), int(data[4 + 3 * j])
    bal[i] += x if op == "dep" else -x
print(" ".join(map(str, bal[1:])))
print(0)
