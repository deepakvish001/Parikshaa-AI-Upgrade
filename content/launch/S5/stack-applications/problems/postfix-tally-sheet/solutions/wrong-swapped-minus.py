import sys

# Wrong: pops a first and b second, so "10 3 -" computes 3 - 10 = -7 instead of 7.
# + and * do not notice, because their order does not matter.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    k = int(data[pos])
    st = []
    for tok in data[pos + 1:pos + 1 + k]:
        if tok in ("+", "-", "*"):
            a = st.pop()
            b = st.pop()
            st.append(a + b if tok == "+" else a - b if tok == "-" else a * b)
        else:
            st.append(int(tok))
    pos += 1 + k
    out.append(str(st[-1]))
print("\n".join(out))
