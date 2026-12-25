import sys


def best_raise(s):
    # Return (largest increase, position of that number counted from 1).
    kind, val, left, right = [], [], [], []
    nodes, ops = [], []

    def node(k, v, a, b):
        kind.append(k)
        val.append(v)
        left.append(a)
        right.append(b)
        nodes.append(len(kind) - 1)

    def apply():
        k = 1 if ops.pop() == "+" else 2
        b = nodes.pop()
        a = nodes.pop()
        node(k, val[a] + val[b] if k == 1 else val[a] * val[b], a, b)

    number = 0
    for i, c in enumerate(s):
        if c.isdigit():
            number = number * 10 + int(c)
            if i + 1 == len(s) or not s[i + 1].isdigit():
                node(0, number, 0, 0)
                number = 0
        elif c == "(":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                apply()
            ops.pop()
        else:
            while ops and ops[-1] != "(" and (ops[-1] == "*" or c == "+"):
                apply()
            ops.append(c)
    while ops:
        apply()
    mult = [0] * len(kind)
    mult[-1] = 1
    for v in range(len(kind) - 1, -1, -1):
        a, b = left[v], right[v]
        if kind[v] == 1:
            mult[a] = mult[b] = mult[v]  # viz: plus
        elif kind[v] == 2:
            mult[a], mult[b] = mult[v] * val[b], mult[v] * val[a]  # viz: times
    best, at, seen = 0, 0, 0
    for v in range(len(kind)):
        if kind[v] == 0:
            seen += 1
            if at == 0 or val[v] < low:
                low, best, at = val[v], mult[v], seen
    return best, at


def main():
    s = sys.stdin.readline().strip()
    print(*best_raise(s))


main()
