import sys

# Wrong: never checks for tags that are still open at the end, so "<a> <b> </b>"
# is reported as OK 2 instead of BAD 4.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    m = int(data[pos])
    toks = data[pos + 1:pos + 1 + m]
    pos += 1 + m
    st, depth, ans = [], 0, None
    for k, tok in enumerate(toks):
        if tok[1] != "/":
            st.append(tok[1:-1])
            depth = max(depth, len(st))
        else:
            if not st or st[-1] != tok[2:-1]:
                ans = f"BAD {k + 1}"
                break
            st.pop()
    out.append(ans if ans else f"OK {depth}")
print("\n".join(out))
