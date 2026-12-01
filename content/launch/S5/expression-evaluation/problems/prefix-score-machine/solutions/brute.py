import sys

sys.setrecursionlimit(100000)


# Brute force: read the prefix line from the LEFT with recursion.
# value(i) returns (value of the expression that starts at token i, index after it).
def value(tokens, i):
    tok = tokens[i]
    if tok not in ("+", "-", "*"):
        return int(tok), i + 1
    a, j = value(tokens, i + 1)
    b, k = value(tokens, j)
    if tok == "+":
        return a + b, k
    if tok == "-":
        return a - b, k
    return a * b, k


lines = sys.stdin.read().split("\n")
t = int(lines[0])
for q in range(t):
    print(value(lines[1 + q].split(), 0)[0])
