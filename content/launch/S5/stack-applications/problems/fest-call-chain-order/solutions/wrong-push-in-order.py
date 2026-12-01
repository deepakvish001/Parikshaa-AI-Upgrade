import sys

# Wrong: pushes the juniors in increasing order, so the LARGEST junior ends on top
# and is called first. The calls go deep correctly, but siblings come out reversed.
data = sys.stdin.read().split()
n = int(data[0])
kids = [[] for _ in range(n + 1)]
for i in range(2, n + 1):
    kids[int(data[i - 1])].append(i)
order = []
st = [1]
while st:
    u = st.pop()
    order.append(u)
    for c in kids[u]:
        st.append(c)
print(" ".join(map(str, order)))
