import sys


def steady_stretches(f, lo, hi):
    # Walks through equal days on BOTH sides, so a stretch with two equal busiest days
    # is counted once for each of them.
    n = len(f)
    left = [-1] * n
    st = []
    for i in range(n):
        while st and f[st[-1]] <= f[i]:
            st.pop()
        left[i] = st[-1] if st else -1
        st.append(i)
    right = [n] * n
    st = []
    for i in range(n - 1, -1, -1):
        while st and f[st[-1]] <= f[i]:
            st.pop()
        right[i] = st[-1] if st else n
        st.append(i)
    cnt = total = 0
    for i in range(n):
        if lo <= f[i] <= hi:
            ways = (i - left[i]) * (right[i] - i)
            cnt += ways
            total += ways * f[i]
    return cnt, total


data = sys.stdin.buffer.read().split()
n, lo, hi = int(data[0]), int(data[1]), int(data[2])
c, t = steady_stretches([int(v) for v in data[3:3 + n]], lo, hi)
print(c, t)
