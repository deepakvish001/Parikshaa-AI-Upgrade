import sys

# Try every change of one operator (and no change at all), and evaluate each new line with a small
# stack evaluator. O(L^2): only for small inputs.
s = sys.stdin.readline().strip()


def value(t):
    # evaluate + - and brackets with a small stack evaluator (no eval)
    st = [[0, 1]]
    i = 0
    while i < len(t):
        c = t[i]
        if c.isdigit():
            j = i
            while j < len(t) and t[j].isdigit():
                j += 1
            st[-1][0] += st[-1][1] * int(t[i:j])
            i = j
            continue
        if c == "+":
            st[-1][1] = 1
        elif c == "-":
            st[-1][1] = -1
        elif c == "(":
            st.append([0, 1])
        else:
            v = st.pop()[0]
            st[-1][0] += st[-1][1] * v
        i += 1
    return st[0][0]


best = value(s)
for k, c in enumerate(s):
    if c in "+-":
        t = s[:k] + ("-" if c == "+" else "+") + s[k + 1:]
        best = max(best, value(t))
print(best)
