import sys

MOD = 10**9 + 7


def total_grit(a):
    # Stops only at STRICTLY smaller values on both sides, so a stretch with two equal minimums is
    # owned by both of them and its grit is added twice.
    n = len(a)
    P = [0] * (n + 1)
    for k in range(n):
        P[k + 1] = (P[k] + a[k]) % MOD
    Q = [0] * (n + 2)
    for k in range(n + 1):
        Q[k + 1] = (Q[k] + P[k]) % MOD
    left, right = [-1] * n, [n] * n
    st = []
    for i in range(n):
        while st and a[st[-1]] >= a[i]:
            st.pop()
        left[i] = st[-1] if st else -1
        st.append(i)
    st = []
    for i in range(n - 1, -1, -1):
        while st and a[st[-1]] >= a[i]:
            st.pop()
        right[i] = st[-1] if st else n
        st.append(i)
    total = 0
    for i in range(n):
        L, R = left[i], right[i]
        share = ((i - L) * (Q[R + 1] - Q[i + 1]) - (R - i) * (Q[i + 1] - Q[L + 1])) % MOD
        total = (total + a[i] * share) % MOD
    return total


data = sys.stdin.buffer.read().split()
n = int(data[0])
print(total_grit([int(v) for v in data[1:1 + n]]))
