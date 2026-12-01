import sys

# Levels: + - lowest, then * /, then unary minus 'u', then ^ (the strongest). ^ groups right to left.
PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "u": 3, "^": 4}


def apply_top(hts, ops):
    # One operation becomes one counter job: its round is one more than its latest input.
    op = ops.pop()
    if op == "u":
        a = hts.pop()
        b = a
    else:
        b = hts.pop()
        a = hts.pop()
    h = max(a, b) + 1
    hts.append(h)  # viz: reduce


def count_rounds(s):
    hts = []  # for every finished operand: the round in which its value is ready (a letter: 0)
    ops = []  # '(' and operations still waiting
    expect = True  # True where an operand must start: at the start, after '(' and after any operator
    for c in s:
        if "a" <= c <= "z":
            hts.append(0)
            expect = False
        elif c == "(":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                apply_top(hts, ops)
            ops.pop()
            expect = False
        elif c == "-" and expect:
            # A minus where an operand should start is unary: push it and pop nothing.
            ops.append("u")
        else:
            p = PREC[c]
            while ops and ops[-1] != "(" and (PREC[ops[-1]] > p or (PREC[ops[-1]] == p and c != "^")):
                apply_top(hts, ops)
            ops.append(c)
            expect = True
    while ops:
        apply_top(hts, ops)
    rounds = hts[-1]  # viz: done
    return rounds


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(str(count_rounds(data[1 + q])))
    sys.stdout.write("\n".join(out) + "\n")


main()
