import sys


def rising_joints(n, volt, ops):
    # ops[k] is [1, i, x] or [2, l, r]. Return the answers of the type 2 messages.
    v = [0] + volt
    tree = [0] * (n + 1)
    flag = [0] * (n + 1)

    def refresh(j):
        if j < 1 or j >= n:
            return
        now = 1 if v[j + 1] > v[j] else 0
        change = now - flag[j]
        flag[j] = now
        while change and j <= n:
            tree[j] += change
            j += j & -j

    def upto(j):
        s = 0
        while j > 0:
            s += tree[j]
            j -= j & -j
        return s

    for j in range(1, n):
        refresh(j)
    out = []
    for t, a, b in ops:
        if t == 1:
            v[a] = b
            refresh(a - 1)
            refresh(a)
        else:
            out.append(upto(b - 1) - upto(a - 1))  # viz: ask
    return out


def main():
    d = list(map(int, sys.stdin.buffer.read().split()))
    n, q = d[0], d[1]
    volt = d[2:2 + n]
    ops = [d[k:k + 3] for k in range(2 + n, 2 + n + 3 * q, 3)]
    print("\n".join(map(str, rising_joints(n, volt, ops))))


main()
