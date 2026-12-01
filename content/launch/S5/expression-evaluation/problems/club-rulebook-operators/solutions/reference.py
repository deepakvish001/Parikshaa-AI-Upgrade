import sys


def move_top(out, ops):
    # The operator on top is complete: send it to the output.
    top = ops.pop()
    out.append(top)  # viz: emit


def to_postfix(s, prec, right):
    # Shunting-yard with a table: prec[c] is the level of c, right[c] is True if c groups right to left.
    out = []
    ops = []
    for c in s:
        if "a" <= c <= "z":
            out.append(c)
        elif c == "(":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                move_top(out, ops)
            ops.pop()
        else:
            p = prec[c]
            # Pop while the top is stronger, or equally strong and c groups left to right.
            while ops and ops[-1] != "(" and (prec[ops[-1]] > p or (prec[ops[-1]] == p and not right[c])):
                move_top(out, ops)
            ops.append(c)
    while ops:
        move_top(out, ops)
    result = "".join(out)  # viz: done
    return result


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    prec, right = {}, {}
    pos = 1
    for _ in range(k):
        c, p, a = data[pos], int(data[pos + 1]), data[pos + 2]
        prec[c] = p
        right[c] = a == "R"
        pos += 3
    t = int(data[pos])
    out = []
    for q in range(t):
        out.append(to_postfix(data[pos + 1 + q], prec, right))
    sys.stdout.write("\n".join(out) + "\n")


main()
