import sys


def z_match(p, t):
    s = p + "#" + t
    z = [0] * len(s)
    left = right = 0
    for i in range(1, len(s)):
        k = 0
        if i < right:
            k = z[i - left]
            if k > right - i:
                k = right - i
        if i + k >= right:
            while i + k < len(s) and s[k] == s[i + k]:
                k += 1
            left, right = i, i + k
        z[i] = k
    return z[len(p) + 1:]


def count_noisy(t, p, G):
    n, m = len(t), len(p)
    head = z_match(p, t)
    tail = [0] + z_match(p[::-1], t[::-1])[::-1]
    tree = [0] * (m + 2)

    def change(length, delta):
        i = length
        while i <= m + 1:
            tree[i] += delta
            i += i & -i

    def upto(i):
        got = 0
        while i > 0:
            got += tree[i]
            i &= i - 1
        return got

    inside = total = 0
    for end in range(m + 1, n + 1):
        change(head[end - m - 1] + 1, 1)
        inside += 1
        old = end - m - G - 1
        if old >= 0:
            change(head[old] + 1, -1)
            inside -= 1
        total += inside - upto(m - tail[end])
    return total


def main():
    data = sys.stdin.read().split()
    print(count_noisy(data[0], data[1], int(data[2])))


main()
