import sys


def wheel_readings(s):
    n = len(s)
    t = "#" + "#".join(s + s) + "#"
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
    total = 0
    for i in range(n, 3 * n):
        length = d[i]
        if length > n:
            length = n - (n - d[i]) % 2
        total += (length + 1) // 2  # viz: centre
    return total


def main():
    s = sys.stdin.readline().strip()
    print(wheel_readings(s))


main()
