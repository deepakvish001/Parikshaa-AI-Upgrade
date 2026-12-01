import sys

# Correct, too slow: walk from the start to the first ')', evaluate that innermost bracket, write its value
# back into the string as one letter, and walk from the start again. O(n) per bracket pair.
PREC = {"!": 4, "&": 3, "^": 2, "|": 1, ">": 0}


def flat(s):
    # s has no brackets: a small two-stack pass.
    vals, ops = [], []

    def red():
        op = ops.pop()
        if op == "!":
            vals.append(1 - vals.pop())
            return
        b, a = vals.pop(), vals.pop()
        vals.append(a & b if op == "&" else a ^ b if op == "^" else a | b if op == "|" else (1 - a) | b)

    for c in s:
        if c in "TF":
            vals.append(1 if c == "T" else 0)
        elif c == "!":
            ops.append(c)
        else:
            while ops and (PREC[ops[-1]] > PREC[c] or (PREC[ops[-1]] == PREC[c] and c != ">")):
                red()
            ops.append(c)
    while ops:
        red()
    return "T" if vals[-1] else "F"


def evaluate(s):
    while True:
        # Walk from the start, remembering the last '(' seen, until the first ')'.
        open_, close = -1, -1
        for i in range(len(s)):
            if s[i] == "(":
                open_ = i
            elif s[i] == ")":
                close = i
                break
        if close == -1:
            return flat(s)
        s = s[:open_] + flat(s[open_ + 1:close]) + s[close + 1:]


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(evaluate(data[1 + q]) for q in range(t)))
