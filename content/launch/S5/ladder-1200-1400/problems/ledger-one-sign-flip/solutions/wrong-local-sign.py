import sys

# Bug: judges each operator by its own sign only. Changing a '-' in front of v is taken to add 2v and
# changing a '+' to subtract 2v, as if the term stood at the top level. Inside a bracket with a minus
# in front, the effect is the other way round.
s = sys.stdin.readline().strip()
stack = [[0, 1, False]]
op, has_op = 1, False
best = 0
i, n = 0, len(s)
while i < n:
    c = s[i]
    if c.isdigit():
        j = i
        while j < n and s[j].isdigit():
            j += 1
        v = int(s[i:j])
        stack[-1][0] += op * v
        if has_op:
            best = max(best, -2 * op * v)
        has_op = False
        i = j
        continue
    if c in "+-":
        op, has_op = (1 if c == "+" else -1), True
    elif c == "(":
        stack.append([0, op, has_op])
        op, has_op = 1, False
    else:
        v, gop, had = stack.pop()
        stack[-1][0] += gop * v
        if had:
            best = max(best, -2 * gop * v)
    i += 1
print(stack[0][0] + best)
