import sys

sys.setrecursionlimit(100000)

# Brute force: build the tree with recursive descent, then measure its height recursively.
#   add := mul (('+'|'-') mul)*     mul := un (('*'|'/') un)*
#   un  := '-' un | pw               pw  := atom ('^' un)?      (so -a^b = -(a^b), a^-b = a^(-b))
#   atom := letter | '(' add ')'


def rounds(s):
    pos = [0]

    def peek():
        return s[pos[0]] if pos[0] < len(s) else ""

    def atom():
        c = s[pos[0]]
        pos[0] += 1
        if c == "(":
            h = add()
            pos[0] += 1
            return h
        return 0

    def pw():
        h = atom()
        if peek() == "^":
            pos[0] += 1
            h = max(h, un()) + 1
        return h

    def un():
        if peek() == "-":
            pos[0] += 1
            return un() + 1
        return pw()

    def mul():
        h = un()
        while peek() in ("*", "/") and peek() != "":
            pos[0] += 1
            h = max(h, un()) + 1
        return h

    def add():
        h = mul()
        while peek() in ("+", "-") and peek() != "":
            pos[0] += 1
            h = max(h, mul()) + 1
        return h

    return add()


data = sys.stdin.read().split()
t = int(data[0])
for q in range(t):
    print(rounds(data[1 + q]))
