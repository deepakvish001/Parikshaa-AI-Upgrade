import re
import sys

# Correct, too slow: find the first ')', evaluate the flat part back to its '(', write the value back
# into the token list, and start scanning again from the beginning. O(n) per bracket pair.


def flat_value(toks):
    # toks: values and operators, no brackets. Do all * first, then + and - left to right.
    out = [toks[0]]
    i = 1
    while i < len(toks):
        op, v = toks[i], toks[i + 1]
        if op == "*":
            out[-1] = out[-1] * v
        else:
            out.append(op)
            out.append(v)
        i += 2
    v = out[0]
    for j in range(1, len(out), 2):
        v = v + out[j + 1] if out[j] == "+" else v - out[j + 1]
    return v


def run(line, table):
    name, s = line.split("=", 1)
    toks = []
    for t in re.findall(r"[0-9]+|[a-z]+|[-+*()]", s):
        if t[0].isdigit():
            toks.append(int(t))
        elif t[0].isalpha():
            toks.append(table[t])
        else:
            toks.append(t)
    while True:
        close = -1
        for i, t in enumerate(toks):  # scan from the start every time
            if t == ")":
                close = i
                break
        if close == -1:
            break
        open_ = close
        while toks[open_] != "(":
            open_ -= 1
        toks = toks[:open_] + [flat_value(toks[open_ + 1:close])] + toks[close + 1:]
    v = flat_value(toks)
    table[name] = v
    return v


data = sys.stdin.read().split()
m = int(data[0])
table = {}
print("\n".join(str(run(data[1 + q], table)) for q in range(m)))
