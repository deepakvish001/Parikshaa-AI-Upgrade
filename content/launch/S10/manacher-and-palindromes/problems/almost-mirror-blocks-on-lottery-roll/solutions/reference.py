import sys


def almost_lucky(s):
    n = len(s)
    back = s[::-1]
    t = "#" + "#".join(s) + "#"
    m = len(t)
    d = [0] * m
    left, right = 0, -1
    total = 0
    for i in range(m):
        k = 0 if i > right else min(d[left + right - i], right - i)
        while i - k - 1 >= 0 and i + k + 1 < m and t[i - k - 1] == t[i + k + 1]:
            k += 1
        d[i] = k
        if i + k > right:
            left, right = i - k, i + k
        a = (i - k) // 2
        b = a + k
        total += (k + 1) // 2
        if a > 0 and b < n:
            more = 0
            high = min(a - 1, n - b - 1)
            x, y = b + 1, n - a + 1
            if high and s[x] == back[y]:
                more = 1
                while more < high:
                    mid = (more + high + 1) // 2
                    if s[x + more : x + mid] == back[y + more : y + mid]:
                        more = mid
                    else:
                        high = mid - 1
            total += 1 + more  # viz: skip
    return total


def main():
    s = sys.stdin.readline().strip()
    print(almost_lucky(s))


main()
