import sys

# Brute force: test every prefix, longest first, with a fresh bracket check. O(n^2).
MATCH = {")": "(", "]": "[", "}": "{", ">": "<"}


def balanced(p):
    st = []
    for c in p:
        if c in MATCH:
            if not st or st[-1] != MATCH[c]:
                return False
            st.pop()
        else:
            st.append(c)
    return not st


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    s = data[1 + q]
    L = len(s)
    while L > 0 and not balanced(s[:L]):
        L -= 1
    out.append(str(L))
print("\n".join(out))
