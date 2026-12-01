import sys

# Brute force: decode the whole string with a stack of partial strings, then index it.
# Only for small tests: the decoded string must fit in memory.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s, p = data[1 + 2 * q], int(data[2 + 2 * q])
    stack = [["", 0]]
    k = 0
    for c in s:
        if c.isdigit():
            k = k * 10 + int(c)
        elif c == "[":
            stack.append(["", k])
            k = 0
        elif c == "]":
            part, mult = stack.pop()
            stack[-1][0] += part * mult
        else:
            stack[-1][0] += c
    text = stack[0][0]
    out.append(text[p - 1] if p <= len(text) else "-")
print("\n".join(out))
