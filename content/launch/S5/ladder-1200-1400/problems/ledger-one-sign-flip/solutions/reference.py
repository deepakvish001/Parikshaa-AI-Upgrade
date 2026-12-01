import sys


def best_after_one_flip(s):
    # One pass with a stack of open brackets. For every term (a number or a bracket) we know its value
    # v and its sign eff in the whole line (the product of the operators in front of it and of all the
    # brackets around it). Changing the operator in front of that term changes the total by -2 * eff * v.
    # Each frame: [value inside, sign of the bracket in the whole line, its operator, had an operator].
    stack = [[0, 1, 1, False]]
    op, has_op = 1, False
    best = 0  # changing nothing is allowed
    i, n = 0, len(s)
    while i < n:
        c = s[i]
        if c.isdigit():
            j = i
            while j < n and s[j].isdigit():
                j += 1
            v = int(s[i:j])
            top = stack[-1]
            eff = top[1] * op
            top[0] += op * v  # viz: num
            if has_op:
                best = max(best, -2 * eff * v)
            has_op = False
            i = j
            continue
        if c == "+" or c == "-":
            op, has_op = (1 if c == "+" else -1), True
        elif c == "(":
            stack.append([0, stack[-1][1] * op, op, has_op])
            op, has_op = 1, False
        else:  # ")"
            v, eff, gop, had = stack.pop()
            stack[-1][0] += gop * v
            if had:
                best = max(best, -2 * eff * v)  # viz: close
        i += 1
    return stack[0][0] + best


def main():
    s = sys.stdin.readline().strip()
    print(best_after_one_flip(s))


main()
