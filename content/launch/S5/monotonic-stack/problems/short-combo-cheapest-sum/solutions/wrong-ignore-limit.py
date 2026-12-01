import sys


def short_combo_total(a, W):
    # The lesson's sum of minimums over ALL subarrays: forgets that a combo has at most W dishes.
    n = len(a)
    left, right, st = [-1] * n, [n] * n, []
    for i in range(n):
        while st and a[st[-1]] > a[i]:
            st.pop()
        left[i] = st[-1] if st else -1
        st.append(i)
    st = []
    for i in range(n - 1, -1, -1):
        while st and a[st[-1]] >= a[i]:
            st.pop()
        right[i] = st[-1] if st else n
        st.append(i)
    return sum((i - left[i]) * (right[i] - i) * a[i] for i in range(n))


data = sys.stdin.buffer.read().split()
n, W = int(data[0]), int(data[1])
print(short_combo_total([int(v) for v in data[2:2 + n]], W))
