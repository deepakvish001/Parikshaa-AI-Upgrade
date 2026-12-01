import sys

# ! binds tightest, then &, then ^, then |, and > (implies) is the weakest.
PREC = {"!": 4, "&": 3, "^": 2, "|": 1, ">": 0}


def apply_top(vals, ops):
    # Pop one operator and its operand(s), push the result (1 = T, 0 = F).
    op = ops.pop()
    if op == "!":
        a = vals.pop()
        b = a
        val = 1 - a
    else:
        b = vals.pop()  # right operand: pushed last
        a = vals.pop()
        if op == "&":
            val = a & b
        elif op == "^":
            val = a ^ b
        elif op == "|":
            val = a | b
        else:
            val = (1 - a) | b  # a > b is false only for T > F
    vals.append(val)  # viz: reduce


def evaluate(s):
    vals = []  # 1 for T, 0 for F
    ops = []  # '(' , '!' and binary operators waiting for their right side
    for c in s:
        if c == "T" or c == "F":
            vals.append(1 if c == "T" else 0)
        elif c == "(" or c == "!":
            # '!' is a prefix operator: nothing on its left belongs to it, so it pops nothing.
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                apply_top(vals, ops)
            ops.pop()
        else:
            # Pop while the top is stronger, or equally strong and c is left-associative.
            # '>' is right-associative: an equal '>' on top must wait.
            while ops and ops[-1] != "(" and (PREC[ops[-1]] > PREC[c] or (PREC[ops[-1]] == PREC[c] and c != ">")):
                apply_top(vals, ops)
            ops.append(c)
    while ops:
        apply_top(vals, ops)
    result = "T" if vals[-1] == 1 else "F"  # viz: done
    return result


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(evaluate(data[1 + q]))
    sys.stdout.write("\n".join(out) + "\n")


main()
