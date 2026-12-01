import sys

# Wrong: a person "reports" the moment she is first reached (preorder), before any
# junior has reported. The order is wrong, and the total printed is only her own dues.
data = sys.stdin.read().split()
n = int(data[0])
par = [0, 0] + [int(x) for x in data[1:n]]
dues = [0] + [int(x) for x in data[n:2 * n]]
kids = [[] for _ in range(n + 1)]
for i in range(2, n + 1):
    kids[par[i]].append(i)
out = []
st = [1]
while st:
    v = st.pop()
    out.append(f"{v} {dues[v]}")
    for c in reversed(kids[v]):
        st.append(c)
print("\n".join(out))
