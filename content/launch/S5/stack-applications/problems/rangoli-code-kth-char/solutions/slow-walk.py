import sys

# SLOW (correct answers, too slow): walks the decoded string one character at a time without storing it,
# using an explicit stack of (index of '[', copies left). It stops at the p-th character, so it needs
# about p steps: hopeless when p is near 10^18.


def kth_char(s, p):
    n = len(s)
    match = [0] * n
    st = []
    for i, c in enumerate(s):
        if c == "[":
            st.append(i)
        elif c == "]":
            match[st.pop()] = i
    frames = []  # (index of '[', copies still to play after this one)
    i = 0
    seen = 0
    while True:
        if i == n:
            return "-"
        c = s[i]
        if c.isalpha():
            seen += 1
            if seen == p:
                return c
            i += 1
        elif c.isdigit():
            k = 0
            while s[i].isdigit():
                k = k * 10 + int(s[i])
                i += 1
            frames.append((i, k - 1))
            i += 1
        else:  # ']'
            o, left = frames[-1]
            if left > 0:
                frames[-1] = (o, left - 1)
                i = o + 1
            else:
                frames.pop()
                i += 1


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(kth_char(data[1 + 2 * q], int(data[2 + 2 * q])) for q in range(t)))
