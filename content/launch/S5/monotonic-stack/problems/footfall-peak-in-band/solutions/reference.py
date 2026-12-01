import sys


def steady_stretches(f, lo, hi):
    # Each stretch is counted at its LEFTMOST busiest day. For day i that is every stretch that
    # starts after left[i] (the previous day with footfall >= f[i]) and ends before right[i]
    # (the next day with footfall > f[i]): (i - left[i]) * (right[i] - i) stretches.
    n = len(f)
    left = [-1] * n
    st = []
    for i in range(n):
        while st and f[st[-1]] < f[i]:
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
    cnt = 0
    total = 0
    for i in range(n):
        ways = (i - left[i]) * (right[i] - i)  # viz: ways
        if lo <= f[i] <= hi:
            cnt += ways
            total += ways * f[i]
    return cnt, total


def main():
    data = sys.stdin.buffer.read().split()
    n, lo, hi = int(data[0]), int(data[1]), int(data[2])
    f = [int(v) for v in data[3:3 + n]]
    cnt, total = steady_stretches(f, lo, hi)
    print(cnt, total)


main()
