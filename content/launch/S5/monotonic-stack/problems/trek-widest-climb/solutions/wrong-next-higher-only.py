import sys


def widest_climb(a):
    # For each start, takes only its NEXT end that is at least as high (the next-greater-or-equal
    # element), not the farthest one.
    n = len(a)
    nxt = [-1] * n
    st = []
    for j in range(n):
        while st and a[st[-1]] <= a[j]:
            nxt[st.pop()] = j
        st.append(j)
    return max([nxt[i] - i for i in range(n) if nxt[i] != -1], default=0)


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    out.append(str(widest_climb([int(v) for v in data[pos + 1:pos + 1 + n]])))
    pos += 1 + n
print("\n".join(out))
