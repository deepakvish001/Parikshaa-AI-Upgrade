import sys

MOD = 10**9 + 7


def total_grit(a):
    # grit(l..r) = min(a[l..r]) * sum(a[l..r]). Each stretch is owned by its LEFTMOST minimum i:
    # l in (L, i] with L = previous index with a <= a[i], r in [i, R) with R = next index with a < a[i].
    # sum over those stretches of sum(a[l..r]) = (i - L) * (Q[R+1] - Q[i+1]) - (R - i) * (Q[i+1] - Q[L+1]),
    # with P = prefix sums of a and Q = prefix sums of P (all modulo MOD).
    n = len(a)
    P = [0] * (n + 1)
    for k in range(n):
        P[k + 1] = (P[k] + a[k]) % MOD
    Q = [0] * (n + 2)
    for k in range(n + 1):
        Q[k + 1] = (Q[k] + P[k]) % MOD
    left = [-1] * n
    st = []
    for i in range(n):
        while st and a[st[-1]] > a[i]:
            st.pop()
        left[i] = st[-1] if st else -1
        st.append(i)
    right = [n] * n
    st = []
    for i in range(n - 1, -1, -1):
        while st and a[st[-1]] >= a[i]:
            st.pop()
        right[i] = st[-1] if st else n
        st.append(i)
    total = 0
    for i in range(n):
        L, R = left[i], right[i]
        share = ((i - L) * (Q[R + 1] - Q[i + 1]) - (R - i) * (Q[i + 1] - Q[L + 1])) % MOD  # viz: share
        total = (total + a[i] * share) % MOD
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    print(total_grit([int(v) for v in data[1:1 + n]]))


main()
