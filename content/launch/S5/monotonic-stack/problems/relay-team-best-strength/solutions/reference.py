import sys


def best_strength(s):
    # Strength of a squad = (weakest stamina) * (total stamina). For each player i, take the widest
    # squad in which s[i] is the weakest: it runs between the nearest strictly smaller player on
    # each side. The best squad is one of these n squads.
    n = len(s)
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + s[i]
    left = [-1] * n  # nearest index on the left with a strictly smaller value, or -1
    st = []
    for i in range(n):
        while st and s[st[-1]] >= s[i]:
            st.pop()
        left[i] = st[-1] if st else -1
        st.append(i)
    right = [n] * n  # nearest index on the right with a strictly smaller value, or n
    st = []
    for i in range(n - 1, -1, -1):
        while st and s[st[-1]] >= s[i]:
            st.pop()
        right[i] = st[-1] if st else n
        st.append(i)
    best = 0
    for i in range(n):
        total = pre[right[i]] - pre[left[i] + 1]
        strength = s[i] * total  # viz: window
        best = max(best, strength)
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = [int(v) for v in data[1:1 + n]]
    print(best_strength(s))


main()
