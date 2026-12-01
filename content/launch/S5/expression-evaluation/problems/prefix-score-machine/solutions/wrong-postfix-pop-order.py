import sys


def evaluate_prefix(tokens):
    stack = []
    for i in range(len(tokens) - 1, -1, -1):
        tok = tokens[i]
        if tok in ("+", "-", "*"):
            # Mistake: pops like in postfix (right operand first), but in prefix the top is the LEFT operand.
            b = stack.pop()
            a = stack.pop()
            if tok == "+":
                stack.append(a + b)
            elif tok == "-":
                stack.append(a - b)
            else:
                stack.append(a * b)
        else:
            stack.append(int(tok))
    return stack[-1]


lines = sys.stdin.read().split("\n")
t = int(lines[0])
print("\n".join(str(evaluate_prefix(lines[1 + q].split())) for q in range(t)))
