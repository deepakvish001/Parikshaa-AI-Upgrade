import sys

sys.setrecursionlimit(100000)

# Brute force: recursive descent, one function per level (fine for the small tests).
#   imp := orx ('>' imp)?          (right-associative)
#   orx := xor ('|' xor)*     xor := and ('^' and)*     and := un ('&' un)*
#   un  := '!' un | 'T' | 'F' | '(' imp ')'


def evaluate(s):
    pos = [0]

    def peek():
        return s[pos[0]] if pos[0] < len(s) else ""

    def un():
        c = peek()
        pos[0] += 1
        if c == "!":
            return 1 - un()
        if c == "(":
            v = imp()
            pos[0] += 1
            return v
        return 1 if c == "T" else 0

    def chain(sub, op, f):
        v = sub()
        while peek() == op:
            pos[0] += 1
            v = f(v, sub())
        return v

    def andx():
        return chain(un, "&", lambda a, b: a & b)

    def xorx():
        return chain(andx, "^", lambda a, b: a ^ b)

    def orx():
        return chain(xorx, "|", lambda a, b: a | b)

    def imp():
        a = orx()
        if peek() == ">":
            pos[0] += 1
            b = imp()
            return (1 - a) | b
        return a

    return "T" if imp() else "F"


data = sys.stdin.read().split()
t = int(data[0])
for q in range(t):
    print(evaluate(data[1 + q]))
