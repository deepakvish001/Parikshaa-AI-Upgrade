import sys

# Mistake: applies every operator from left to right, like a pocket calculator, so
# 3*45 + 2*120 becomes ((3 * 45) + 2) * 120 instead of 135 + 240.
lines = sys.stdin.read().split("\n")
t = int(lines[0])
out = []
for k in range(1, t + 1):
    s = lines[k].rstrip("\r")
    value, op, i, n = 0, "+", 0, len(s)
    while i < n:
        c = s[i]
        if c == " ":
            i += 1
        elif c.isdigit():
            x = 0
            while i < n and s[i].isdigit():
                x = x * 10 + int(s[i])
                i += 1
            if op == "+":
                value += x
            elif op == "-":
                value -= x
            else:
                value *= x
        else:
            op = c
            i += 1
    out.append(str(value))
print("\n".join(out))
