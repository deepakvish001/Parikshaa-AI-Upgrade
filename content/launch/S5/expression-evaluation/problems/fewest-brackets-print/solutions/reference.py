import sys

# Precedence: ^ binds tightest, then * /, then + -. A letter (a leaf) never needs brackets: level 4.
PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}


def fewest_brackets(s):
    n = len(s)
    left = [-1] * n
    right = [-1] * n
    wrap = [False] * n  # wrap[i]: the operand that ends at index i needs brackets
    stack = []
    # 1) Rebuild the tree from postfix: every node is the index of its character.
    for i in range(n):
        c = s[i]
        if c in PREC:
            b = stack.pop()  # right operand: pushed last
            a = stack.pop()
            left[i] = a
            right[i] = b
            p = PREC[c]
            pa = PREC.get(s[a], 4)
            pb = PREC.get(s[b], 4)
            # Left child: brackets if it is weaker, or equally strong under a right-associative ^.
            need_left = pa < p or (pa == p and c == "^")
            # Right child: brackets if it is weaker, or equally strong under a left-associative + - * /.
            need_right = pb < p or (pb == p and c != "^")
            wrap[a] = need_left
            wrap[b] = need_right  # viz: link
        stack.append(i)
    # 2) In-order walk with an explicit stack (the tree can be 10^5 levels deep).
    #    x >= 0: visit node x;  -1: write ")";  -2 - k: write the operator s[k].
    out = []
    todo = [stack[0]]
    while todo:
        x = todo.pop()
        if x == -1:
            out.append(")")
        elif x < -1:
            out.append(s[-2 - x])
        else:
            if wrap[x]:
                out.append("(")
                todo.append(-1)
            if left[x] == -1:
                out.append(s[x])
            else:
                todo.append(right[x])
                todo.append(-2 - x)
                todo.append(left[x])
    result = "".join(out)  # viz: done
    return result


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(fewest_brackets(data[1 + q]))
    sys.stdout.write("\n".join(out) + "\n")


main()
