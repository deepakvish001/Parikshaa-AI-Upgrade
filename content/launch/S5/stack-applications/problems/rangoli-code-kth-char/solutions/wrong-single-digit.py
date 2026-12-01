import sys

# WRONG: takes only the digit right before '[' as the multiplier, so "12[a]" repeats "a" 2 times
# instead of 12 (and "100[ab]" repeats it 0 times).
CAP = 2 * 10**18


def kth_char(s, p):
    n = len(s)
    match, body, stack, cur = [0] * n, [0] * n, [], 0
    for i in range(n):
        c = s[i]
        if c == "[":
            stack.append((i, cur, int(s[i - 1])))  # BUG: one digit only
            cur = 0
        elif c == "]":
            o, before, mult = stack.pop()
            match[o], body[o] = i, cur
            cur = min(CAP, before + min(CAP, mult * cur))
        elif c.isalpha():
            cur = min(CAP, cur + 1)
    if p > cur:
        return "-"
    i = 0
    while True:
        c = s[i]
        if c.isalpha():
            if p == 1:
                return c
            p -= 1
            i += 1
            continue
        while s[i].isdigit():
            i += 1
        o = i
        size = min(CAP, int(s[o - 1]) * body[o])  # BUG
        if p <= size:
            p = (p - 1) % body[o] + 1
            i = o + 1
        else:
            p -= size
            i = match[o] + 1


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(kth_char(data[1 + 2 * q], int(data[2 + 2 * q])) for q in range(t)))
