import sys


def mirror_pieces(s):
    flip = dict(zip("ilovwxbdpq#", "ilovwxdbqp#"))
    t = "#" + "#".join(s) + "#"
    m = len(t)
    d = [-1] * m
    left, right = 0, -1
    total = 0
    for i in range(m):
        if flip.get(t[i]) == t[i]:
            k = 0 if i > right else min(d[left + right - i], right - i)
            while i - k - 1 >= 0 and i + k + 1 < m and flip.get(t[i - k - 1]) == t[i + k + 1]:
                k += 1
            d[i] = k
            if i + k > right:
                left, right = i - k, i + k
        total += (d[i] + 1) // 2  # viz: centre
    return total


def main():
    s = sys.stdin.readline().strip()
    print(mirror_pieces(s))


main()
