import sys

data = sys.stdin.read().split()
q = int(data[0])
st = []
pos = 1
out = []
for _ in range(q):
    op = data[pos]
    if op == "1":
        st.extend([int(data[pos + 1])] * int(data[pos + 2]))
        pos += 3
    elif op == "2":
        out.append(st.pop() if st else -1)
        pos += 1
    else:
        k, v = int(data[pos + 1]), int(data[pos + 2])
        for i in range(min(k, len(st))):
            st[i] += v
        pos += 3
print("\n".join(map(str, out)))
