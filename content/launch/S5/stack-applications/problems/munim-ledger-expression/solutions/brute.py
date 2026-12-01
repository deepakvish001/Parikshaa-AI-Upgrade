import sys

# Brute force: a recursive-descent parser that follows the grammar directly.
# expr = term (('+' | '-') term)*, term = factor ('*' factor)*, factor = '-' factor | number | '(' expr ')'.
# It recurses once per bracket level, so it only runs on the small tests.
sys.setrecursionlimit(10000)
MOD = 10**9 + 7


def parse(s):
    pos = [0]

    def factor():
        if s[pos[0]] == "-":
            pos[0] += 1
            return -factor()
        if s[pos[0]] == "(":
            pos[0] += 1
            v = expr()
            pos[0] += 1  # skip ')'
            return v
        j = pos[0]
        while j < len(s) and s[j].isdigit():
            j += 1
        v = int(s[pos[0]:j])
        pos[0] = j
        return v

    def term():
        v = factor()
        while pos[0] < len(s) and s[pos[0]] == "*":
            pos[0] += 1
            v = v * factor()
        return v

    def expr():
        v = term()
        while pos[0] < len(s) and s[pos[0]] in "+-":
            op = s[pos[0]]
            pos[0] += 1
            w = term()
            v = v + w if op == "+" else v - w
        return v

    return expr() % MOD


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(parse(data[1 + q])) for q in range(t)))
