import sys
import random


def z_array(s):
    n = len(s)
    z = [0] * n
    z[0] = n
    left = right = 0
    for i in range(1, n):
        k = 0
        if i < right:
            k = min(right - i, z[i - left])
        while i + k < n and s[k] == s[i + k]:
            k += 1
        z[i] = k
        if i + k > right:
            left, right = i, i + k
    return z


def routines(s):
    # Return (smallest possible routine, number of possible routines).
    n = len(s)
    z = z_array(s)
    back = z_array(s[::-1])
    mod = 67108859
    base = random.randrange(1000, mod - 1000)
    h = [0] * (n + 1)
    power = [1] * (n + 1)
    for i, c in enumerate(s):
        h[i + 1] = (h[i] * base + ord(c)) % mod
        power[i + 1] = power[i] * base % mod
    smallest, count = 0, 0
    for p in range(1, n):
        first = z[p]
        last = n - p - 1 - back[p]
        good = False
        if first == n - p:
            good = True
        elif first == last:
            good = first < p or first + 2 * p >= n
        elif last - first == p and s[first] == s[last + p]:
            a, b, size = first + 1, first + p + 1, p - 1
            good = (h[a + size] - h[a] * power[size]) % mod == (h[b + size] - h[b] * power[size]) % mod
        count += good  # viz: try
        if good and smallest == 0:
            smallest = p
    return smallest, count


def main():
    print(*routines(sys.stdin.read().split()[0]))


main()
