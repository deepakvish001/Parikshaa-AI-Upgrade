import sys

# SLOW (correct answers, too slow): find the innermost bracket pair, work out what is inside,
# write the value back into the string, and start again. Each round scans and rebuilds the whole
# string, so with p bracket pairs it costs O(p * n): about 10^10 steps on a 200000-character input.
MOD = 10**9 + 7


def flat_value(s):
    # Evaluates an expression with no brackets: unary minus, then '*', then '+' and '-' left to right.
    terms = []  # signed terms of the sum
    sign = 1
    cur = None  # the product being built
    i, n = 0, len(s)
    expect_operand = True
    pending_neg = 1
    op = "+"
    while i < n:
        c = s[i]
        if c == "-" and expect_operand:
            pending_neg = -pending_neg
            i += 1
            continue
        if c.isdigit():
            j = i
            while j < n and s[j].isdigit():
                j += 1
            v = int(s[i:j]) * pending_neg % MOD
            pending_neg = 1
            cur = v if op != "*" else cur * v % MOD
            expect_operand = False
            i = j
            continue
        if c == "*":
            op = "*"
        else:
            terms.append(sign * cur)
            sign = 1 if c == "+" else -1
            op = c
        expect_operand = True
        i += 1
    terms.append(sign * cur)
    return sum(terms) % MOD


def evaluate(s):
    while True:
        close = -1
        for i in range(len(s)):
            if s[i] == ")":
                close = i
                break
        if close == -1:
            return flat_value(s)
        open_ = close
        while s[open_] != "(":
            open_ -= 1
        s = s[:open_] + str(flat_value(s[open_ + 1:close])) + s[close + 1:]


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(str(evaluate(data[1 + q])) for q in range(t)))
