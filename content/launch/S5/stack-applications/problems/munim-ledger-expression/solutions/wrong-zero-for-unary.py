import sys

# WRONG: turns every unary minus into "0-" and then evaluates without a unary operator.
# "2*-3" becomes "2*0-3" = -3 (should be -6), and "5--3" becomes "5-0-3" = 2 (should be 8).
MOD = 10**9 + 7
PREC = {"*": 2, "+": 1, "-": 1}


def reduce_top(nums, ops):
    op = ops.pop()
    right = nums.pop()
    left = nums.pop()
    if op == "+":
        nums.append((left + right) % MOD)
    elif op == "-":
        nums.append((left - right) % MOD)
    else:
        nums.append(left * right % MOD)


def evaluate(s):
    # Rewrite unary minus as "0-".
    parts = []
    expect_operand = True
    for c in s:
        if c == "-" and expect_operand:
            parts.append("0-")
            continue
        parts.append(c)
        expect_operand = c in "(+-*"
    s = "".join(parts)
    nums, ops = [], []
    i, n = 0, len(s)
    while i < n:
        c = s[i]
        if c.isdigit():
            j = i
            while j < n and s[j].isdigit():
                j += 1
            nums.append(int(s[i:j]) % MOD)
            i = j
            continue
        if c == "(":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                reduce_top(nums, ops)
            ops.pop()
        else:
            while ops and ops[-1] != "(" and PREC[ops[-1]] >= PREC[c]:
                reduce_top(nums, ops)
            ops.append(c)
        i += 1
    while ops:
        reduce_top(nums, ops)
    return nums[-1]


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(evaluate(data[1 + q])) for q in range(t)))
