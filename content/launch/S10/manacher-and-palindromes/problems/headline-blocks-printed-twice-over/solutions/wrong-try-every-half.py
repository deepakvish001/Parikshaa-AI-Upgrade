import sys


def doubled_pieces(s):
    n = len(s)
    t = "#" + "#".join(s) + "#"
    m = len(t)
    d = [0] * m
    left, right = 0, -1
    for i in range(m):
        k = 0 if i > right else min(d[left + right - i], right - i)
        while i - k - 1 >= 0 and i + k + 1 < m and t[i - k - 1] == t[i + k + 1]:
            k += 1
        d[i] = k
        if i + k > right:
            left, right = i - k, i + k
    ends = [[] for _ in range(2 * m)]
    for i in range(m):
        ends[i + d[i]].append(i)
    tree = [p & -p for p in range(m + 1)]

    def below(p):
        got = 0
        while p:
            got += tree[p]
            p &= p - 1
        return got

    total = gone = 0
    for gap in range(2, m - 1, 2):
        while gone < gap:
            for i in ends[gone]:
                p = i + 1
                while p <= m:
                    tree[p] -= 1
                    p += p & -p
            gone += 1
        half = d[gap] // 2
        for size in range(1, half + 1):
            if d[gap - size] >= size:
                total += 1
    return total


def main():
    s = sys.stdin.readline().strip()
    print(doubled_pieces(s))


main()
