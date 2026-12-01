import re
import sys

sys.setrecursionlimit(100000)

# Brute force: a recursive-descent parser (one function per level), fine for small tests.
#   expr := term (('+' | '-') term)*      term := factor ('*' factor)*      factor := number | name | '(' expr ')'


def run(line, table):
    name, s = line.split("=", 1)
    toks = re.findall(r"[0-9]+|[a-z]+|[-+*()]", s)
    pos = [0]

    def factor():
        t = toks[pos[0]]
        pos[0] += 1
        if t == "(":
            v = expr()
            pos[0] += 1  # skip ')'
            return v
        return int(t) if t[0].isdigit() else table[t]

    def term():
        v = factor()
        while pos[0] < len(toks) and toks[pos[0]] == "*":
            pos[0] += 1
            v = v * factor()
        return v

    def expr():
        v = term()
        while pos[0] < len(toks) and toks[pos[0]] in "+-":
            op = toks[pos[0]]
            pos[0] += 1
            w = term()
            v = v + w if op == "+" else v - w
        return v

    v = expr()
    table[name] = v
    return v


data = sys.stdin.read().split()
m = int(data[0])
table = {}
for q in range(m):
    print(run(data[1 + q], table))
