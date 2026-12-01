import sys

sys.setrecursionlimit(100000)
OPS = "+-*/^"


# Brute force: read the postfix line from the RIGHT with recursion.
# The last character is the root; before it comes the right operand, and before that the left one.
def build(s, i):
    # Returns (prefix string of the expression that ends at index i, index just before it starts).
    c = s[i]
    if c not in OPS:
        return c, i - 1
    right, j = build(s, i - 1)
    left, k = build(s, j)
    return c + left + right, k


data = sys.stdin.read().split()
t = int(data[0])
for q in range(t):
    s = data[1 + q]
    print(build(s, len(s) - 1)[0])
