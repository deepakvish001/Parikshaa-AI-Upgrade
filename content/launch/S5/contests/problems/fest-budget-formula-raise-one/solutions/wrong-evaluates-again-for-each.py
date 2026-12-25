import sys


def value_of(tokens):
    nums, ops = [], []

    def apply():
        op = ops.pop()
        b = nums.pop()
        a = nums.pop()
        nums.append(a + b if op == "+" else a * b)

    for t in tokens:
        if isinstance(t, int):
            nums.append(t)
        elif t == "(":
            ops.append(t)
        elif t == ")":
            while ops[-1] != "(":
                apply()
            ops.pop()
        else:
            while ops and ops[-1] != "(" and (ops[-1] == "*" or t == "+"):
                apply()
            ops.append(t)
    while ops:
        apply()
    return nums[0]


def main():
    s = sys.stdin.readline().strip()
    tokens = [int(x) if x.isdigit() else x for x in re.findall(r"\d+|[+*()]", s)]
    base = value_of(tokens)
    where = [i for i, t in enumerate(tokens) if isinstance(t, int)]
    best, at = -1, 0
    for k, i in enumerate(where, 1):
        tokens[i] += 1
        gain = value_of(tokens) - base
        tokens[i] -= 1
        if gain > best:
            best, at = gain, k
    print(best, at)


import re

main()
