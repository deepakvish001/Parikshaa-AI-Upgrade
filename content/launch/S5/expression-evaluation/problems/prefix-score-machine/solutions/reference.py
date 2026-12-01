import sys


def evaluate_prefix(tokens):
    # Prefix: scan from the RIGHT end. A number is pushed; an operator pops its two operands.
    stack = []
    for i in range(len(tokens) - 1, -1, -1):
        tok = tokens[i]
        if tok == "+" or tok == "-" or tok == "*":
            # The operand pushed last is the one written first: the LEFT operand.
            a = stack.pop()
            b = stack.pop()
            if tok == "+":
                val = a + b
            elif tok == "-":
                val = a - b
            else:
                val = a * b
            stack.append(val)  # viz: apply
        else:
            stack.append(int(tok))
    result = stack[-1]  # viz: done
    return result


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = []
    for q in range(t):
        out.append(str(evaluate_prefix(lines[1 + q].split())))
    sys.stdout.write("\n".join(out) + "\n")


main()
