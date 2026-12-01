import sys

# Brute force without a stack: find the first operator, replace "a b op" by its value
# in the token list, and repeat until one number is left. O(k^2) per expression.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    k = int(data[pos])
    toks = data[pos + 1:pos + 1 + k]
    pos += 1 + k
    while len(toks) > 1:
        i = 0
        while toks[i] not in ("+", "-", "*"):
            i += 1
        a, b = int(toks[i - 2]), int(toks[i - 1])
        v = a + b if toks[i] == "+" else a - b if toks[i] == "-" else a * b
        toks = toks[:i - 2] + [str(v)] + toks[i + 1:]
    out.append(toks[0])
print("\n".join(out))
