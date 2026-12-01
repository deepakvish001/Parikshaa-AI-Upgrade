import sys

# Brute force: check every substring with a stack, keep the longest (leftmost on ties). O(n^3).
OPEN_OF = {")": "(", "]": "[", "}": "{"}


def balanced(t):
    st = []
    for c in t:
        if c in "([{":
            st.append(c)
        elif not st or st.pop() != OPEN_OF[c]:
            return False
    return not st


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s = data[1 + q]
    best, start = 0, 0
    for length in range(len(s), 0, -1):
        for a in range(len(s) - length + 1):
            if balanced(s[a:a + length]):
                best, start = length, a + 1
                break
        if best:
            break
    out.append(f"{best} {start}")
print("\n".join(out))
