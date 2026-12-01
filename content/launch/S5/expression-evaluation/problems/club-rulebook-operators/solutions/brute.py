import sys

sys.setrecursionlimit(100000)

# Brute force: precedence climbing with recursion (fine for the small tests).
data = sys.stdin.read().split()
k = int(data[0])
prec, right = {}, {}
pos = 1
for _ in range(k):
    prec[data[pos]] = int(data[pos + 1])
    right[data[pos]] = data[pos + 2] == "R"
    pos += 3
t = int(data[pos])


def convert(s):
    i = [0]

    def primary():
        c = s[i[0]]
        i[0] += 1
        if c == "(":
            r = expr(0)
            i[0] += 1  # ')'
            return r
        return c

    def expr(min_level):
        left = primary()
        while i[0] < len(s) and s[i[0]] in prec and prec[s[i[0]]] >= min_level:
            op = s[i[0]]
            i[0] += 1
            nxt = prec[op] if right[op] else prec[op] + 1
            rhs = expr(nxt)
            left = left + rhs + op
        return left

    return expr(0)


for q in range(t):
    print(convert(data[pos + 1 + q]))
