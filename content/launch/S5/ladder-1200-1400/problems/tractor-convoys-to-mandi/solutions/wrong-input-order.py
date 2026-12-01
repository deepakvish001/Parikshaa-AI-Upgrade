import sys

# Wrong: forgets to sort the tractors by position and walks them in the order they were
# written down. The stack logic needs the road order, back to front.
data = sys.stdin.buffer.read().split()
n, D = int(data[0]), int(data[1])
tr = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
st = []
for p, v in tr:
    d = D - p
    size = 1
    while st and st[-1][0] * v <= d * st[-1][1]:
        size += st[-1][2]
        st.pop()
    st.append((d, v, size))
print(len(st))
print(" ".join(str(c[2]) for c in reversed(st)))
