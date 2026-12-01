import sys


def pairs_within(a, b, W):
    # Number of (x, y) with 1 <= x <= a, 1 <= y <= b and x + y - 1 <= W:
    # x is how far the combo reaches left (counting the dish), y how far it reaches right.
    A = min(a, W)
    c = max(0, min(W - b + 1, A))  # for x <= c every y in 1..b fits
    full = c * b
    lo, hi = W - A + 1, W - c  # for x in c+1..A, y can be 1..W-x+1; these bounds add up W-x+1
    part = hi * (hi + 1) // 2 - (lo - 1) * lo // 2 if hi >= lo else 0
    return full + part


def short_combo_total(a, W):
    # Each combo is owned by its LEFTMOST cheapest dish i: it starts after L (previous dish with price <= a[i])
    # and ends before R (next dish with price < a[i]). Dish i owns the combos of length <= W among those.
    n = len(a)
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
        ways = pairs_within(i - left[i], right[i] - i, W)  # viz: ways
        total += ways * a[i]
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, W = int(data[0]), int(data[1])
    print(short_combo_total([int(v) for v in data[2:2 + n]], W))


main()
