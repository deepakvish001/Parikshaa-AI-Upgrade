import sys

MOD = 10**9 + 7
# Precedence: unary minus 'u' binds tightest, then '*', then binary '+' and '-'.
PREC = {"u": 3, "*": 2, "+": 1, "-": 1}


def reduce_top(nums, ops):
    # Pop one operator and its operand(s), push the result back on nums.
    op = ops.pop()
    right = nums.pop()
    if op == "u":
        left = 0
        val = (-right) % MOD
    else:
        left = nums.pop()
        if op == "+":
            val = (left + right) % MOD
        elif op == "-":
            val = (left - right) % MOD
        else:
            val = left * right % MOD
    nums.append(val)  # viz: reduce


def evaluate(s):
    nums = []  # values, each kept in 0..MOD-1
    ops = []  # '(' and operators waiting for their right side
    expect_operand = True  # True at the start, after '(' and after any operator
    i, n = 0, len(s)
    while i < n:
        c = s[i]
        if c.isdigit():
            j = i
            while j < n and s[j].isdigit():
                j += 1
            nums.append(int(s[i:j]) % MOD)
            expect_operand = False
            i = j
            continue
        if c == "(":
            depth, j = 0, i  # first find the matching bracket
            while True:
                depth += (s[j] == "(") - (s[j] == ")")
                if depth == 0:
                    break
                j += 1
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                reduce_top(nums, ops)
            ops.pop()
            expect_operand = False
        elif c == "-" and expect_operand:
            # A minus where a number should start is unary. It is a prefix operator: push it, pop nothing.
            ops.append("u")
        else:
            # A binary operator first finishes every waiting operator of the same or higher precedence.
            while ops and ops[-1] != "(" and PREC[ops[-1]] >= PREC[c]:
                reduce_top(nums, ops)
            ops.append(c)
            expect_operand = True
        i += 1
    while ops:
        reduce_top(nums, ops)
    result = nums[-1]  # viz: done
    return result


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(str(evaluate(data[1 + q])))
    sys.stdout.write("\n".join(out) + "\n")


main()
