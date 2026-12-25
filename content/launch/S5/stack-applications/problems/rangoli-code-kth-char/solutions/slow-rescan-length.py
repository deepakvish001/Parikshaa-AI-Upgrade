import sys

# Lengths are capped at CAP: any length >= CAP is stored as CAP. Every p is at most 10^18 < CAP,
# so a capped length is still "longer than p", and that is all the search needs to know.
CAP = 2 * 10**18


def block_lengths(s):
    # One pass with an explicit stack. Returns (match, body, total):
    # match[i] = index of the ']' that closes the '[' at i; body[i] = decoded length of what is inside it.
    n = len(s)
    match = [0] * n
    body = [0] * n
    stack = []  # one frame per open '[': (index of '[', length before the block, multiplier)
    cur = 0  # decoded length of the current level so far
    k = 0
    for i in range(n):
        c = s[i]
        if c.isdigit():
            k = k * 10 + int(c)
        elif c == "[":
            stack.append((i, cur, k))
            cur = 0
            k = 0
        elif c == "]":
            o, before, mult = stack.pop()
            match[o] = i
            body[o] = cur
            cur = min(CAP, before + min(CAP, mult * cur))  # viz: close
        else:
            cur = min(CAP, cur + 1)
    return match, body, cur


def kth_char(s, p):
    match, body, total = block_lengths(s)
    if p > total:
        return "-"
    lo, hi = 0, len(s)  # the part of s we are inside: s[lo:hi]
    i = lo
    while True:
        c = s[i]
        if c.isalpha():
            if p == 1:
                return c  # viz: found
            p -= 1
            i += 1
            continue
        k = 0
        while s[i].isdigit():
            k = k * 10 + int(s[i])
            i += 1
        o = i  # s[o] == '['
        size = min(CAP, k * block_lengths(s[o + 1:match[o]])[2])  # length of the block, counted again
        if p <= size:
            # The answer is inside this block. Every copy is the same, so go into one copy.
            p = (p - 1) % body[o] + 1
            lo, hi = o + 1, match[o]
            i = lo  # viz: enter
        else:
            p -= size
            i = match[o] + 1


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        s = data[1 + 2 * q]
        p = int(data[2 + 2 * q])
        out.append(kth_char(s, p))
    sys.stdout.write("\n".join(out) + "\n")


main()
