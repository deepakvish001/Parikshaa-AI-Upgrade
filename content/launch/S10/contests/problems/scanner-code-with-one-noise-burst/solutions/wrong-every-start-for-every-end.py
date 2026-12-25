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
    head = [min(x, m - 1) for x in z_match(p, t)]
    tail = [0] + [min(x, m - 1) for x in z_match(p[::-1], t[::-1])][::-1]
    tree = [0] * (m + 1)

    def change(length, delta):
        i = length
        while i < m:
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
        new = head[end - m - 1]
        if new:
            change(new, 1)
            inside += 1
        old = end - m - G - 1
        if old >= 0 and head[old]:
            change(head[old], -1)
            inside -= 1
        if tail[end]:  # viz: end
            need = m - tail[end]
            for start in range(max(0, end - m - G), end - m):
                if head[start] >= need:
                    total += 1
    return total


def main():
    data = sys.stdin.read().split()
    print(count_noisy(data[0], data[1], int(data[2])))


main()
