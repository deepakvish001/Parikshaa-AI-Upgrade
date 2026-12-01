import sys

# Brute force: a stack of (text, level) pieces, joined as we read the postfix line.
PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}
data = sys.stdin.read().split()
t = int(data[0])
for q in range(t):
    stack = []
    for c in data[1 + q]:
        if c in PREC:
            b_text, pb = stack.pop()
            a_text, pa = stack.pop()
            p = PREC[c]
            if pa < p or (pa == p and c == "^"):
                a_text = "(" + a_text + ")"
            if pb < p or (pb == p and c != "^"):
                b_text = "(" + b_text + ")"
            stack.append((a_text + c + b_text, p))
        else:
            stack.append((c, 4))
    print(stack[0][0])
