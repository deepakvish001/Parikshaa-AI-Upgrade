import sys

# Correct idea, too slow: every join copies both operand strings into a new string.
# On a chain of 10^5 operators that is about 10^10 character copies.
PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}


def fewest_brackets(s):
    texts = []
    levels = []
    for c in s:
        if c in PREC:
            b, pb = texts.pop(), levels.pop()
            a, pa = texts.pop(), levels.pop()
            p = PREC[c]
            if pa < p or (pa == p and c == "^"):
                a = "(" + a + ")"
            if pb < p or (pb == p and c != "^"):
                b = "(" + b + ")"
            texts.append(a + c + b)
            levels.append(p)
        else:
            texts.append(c)
            levels.append(4)
    return texts[0]


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(fewest_brackets(data[1 + q]) for q in range(t)))
