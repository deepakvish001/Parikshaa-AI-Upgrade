import sys


def best_strength(s):
    # Stops the window at an EQUAL value on both sides, so for 5 5 neither player's window
    # holds the other one, and the squad of both (5 * 10 = 50) is never tried.
    n = len(s)
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + s[i]
    left = [-1] * n
    st = []
    for i in range(n):
        while st and s[st[-1]] > s[i]:
            st.pop()
        left[i] = st[-1] if st else -1
        st.append(i)
    right = [n] * n
    st = []
    for i in range(n - 1, -1, -1):
        while st and s[st[-1]] > s[i]:
            st.pop()
        right[i] = st[-1] if st else n
        st.append(i)
    return max(s[i] * (pre[right[i]] - pre[left[i] + 1]) for i in range(n))


data = sys.stdin.buffer.read().split()
n = int(data[0])
print(best_strength([int(v) for v in data[1:1 + n]]))
