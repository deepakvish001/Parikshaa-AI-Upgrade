import sys

# * binds tighter than + and -; operators of one level go left to right.
PREC = {"+": 1, "-": 1, "*": 2}


def apply_top(nums, ops):
    # Pop one operator and its two values (right first), push the result.
    op = ops.pop()
    b = nums.pop()
    a = nums.pop()
    if op == "+":
        val = a + b
    elif op == "-":
        val = a - b
    else:
        val = a * b
    nums.append(val)  # viz: reduce


def run_line(line, table):
    eq = line.index("=")
    name = line[:eq]
    s = line[eq + 1:]
    nums = []  # values waiting for an operator
    ops = []  # '(' and operators waiting for their right side
    i, n = 0, len(s)
    while i < n:
        c = s[i]
        if c.isdigit() or c.isalpha():
            # Read the whole token: every digit of a number, every letter of a name.
            j = i
            while j < n and s[j].isalnum():
                j += 1
            tok = s[i:j]
            nums.append(int(tok) if c.isdigit() else table[tok])
            i = j
            continue
        if c == "(":
            ops.append(c)
        elif c == ")":
            while ops[-1] != "(":
                apply_top(nums, ops)
            ops.pop()
        else:
            # Finish every waiting operator of the same or higher level first (left to right).
            while ops and ops[-1] != "(" and PREC[ops[-1]] >= PREC[c]:
                apply_top(nums, ops)
            ops.append(c)
        i += 1
    while ops:
        apply_top(nums, ops)
    value = nums[-1]
    # Store only after the whole right side is done: x=x+1 uses the old x.
    table[name] = value  # viz: assign
    return value


def main():
    data = sys.stdin.read().split()
    m = int(data[0])
    table = {}
    out = []
    for q in range(m):
        out.append(str(run_line(data[1 + q], table)))
    sys.stdout.write("\n".join(out) + "\n")


main()
