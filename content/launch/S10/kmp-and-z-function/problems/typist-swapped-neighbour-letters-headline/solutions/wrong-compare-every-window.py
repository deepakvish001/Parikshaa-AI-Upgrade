import sys


def z_array(s):
    n = len(s)
    z = [0] * n
    left = right = 0
    for i in range(1, n):
        k = 0
        if i < right:
            k = z[i - left]
            if k > right - i:
                k = right - i
        while i + k < n and s[k] == s[i + k]:
            k += 1
        z[i] = k
        if i + k > right:
            left, right = i, i + k
    return z


def find_headline(p, t):
    # Return (number of windows carrying p, 1-based start of the first; 0 if none).
    m, n = len(p), len(t)
    front = z_array(p + "#" + t)
    back = z_array(p[::-1] + "#" + t[::-1])
    total = first = 0
    for i in range(n - m + 1):
        a = 0
        while a < m and t[i + a] == p[a]:
            a += 1
        good = a >= m
        if not good and a + 1 < m and t[i + a] == p[a + 1] and t[i + a + 1] == p[a]:
            b = back[m + 1 + n - i - m]
            good = b >= m - a - 2
        total += good  # viz: window
        if good and not first:
            first = i + 1
    return total, first


def main():
    data = sys.stdin.read().split()
    print(*find_headline(data[0], data[1]))


main()
