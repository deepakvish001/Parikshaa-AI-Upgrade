import sys

# Correct, too slow: walk from the start to the first ')', work out the rounds of that innermost bracket,
# put one ready-made operand (with that many rounds) in its place, and walk from the start again.
PREC = {"+": 1, "-": 1, "*": 2, "/": 2, "u": 3, "^": 4}


def flat_rounds(toks):
    # toks: integers (operands with their rounds) and operator characters, no brackets.
    hts, ops = [], []
    expect = True

    def red():
        op = ops.pop()
        if op == "u":
            hts.append(hts.pop() + 1)
        else:
            b, a = hts.pop(), hts.pop()
            hts.append(max(a, b) + 1)

    for tk in toks:
        if isinstance(tk, int):
            hts.append(tk)
            expect = False
        elif tk == "-" and expect:
            ops.append("u")
        else:
            while ops and (PREC[ops[-1]] > PREC[tk] or (PREC[ops[-1]] == PREC[tk] and tk != "^")):
                red()
            ops.append(tk)
            expect = True
    while ops:
        red()
    return hts[-1]


def rounds(s):
    toks = [0 if "a" <= c <= "z" else c for c in s]
    while True:
        open_, close = -1, -1
        for i in range(len(toks)):
            if toks[i] == "(":
                open_ = i
            elif toks[i] == ")":
                close = i
                break
        if close == -1:
            return flat_rounds(toks)
        toks = toks[:open_] + [flat_rounds(toks[open_ + 1:close])] + toks[close + 1:]


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(rounds(data[1 + q])) for q in range(t)))
