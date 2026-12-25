import sys


def fewest_stamps(s, w):
    n = len(s)
    t = "#" + "#".join(s) + "#"
    m = len(t)
    d = [0] * m
    reach = [0] * (n + 1)
    left, right = 0, -1
    for i in range(m):
        k = 0 if i > right else min(d[left + right - i], right - i)
        while i - k - 1 >= 0 and i + k + 1 < m and t[i - k - 1] == t[i + k + 1]:
            k += 1
        d[i] = k
        if i + k > right:
            left, right = i - k, i + k
        width = k
        if width > w:
            width = w - (k - w) % 2
        start = (i - width) // 2
        reach[start] = max(reach[start], start + width)  # viz: centre
    stamps = done = far = 0
    for x in range(n):
        far = max(far, reach[x])
        if x == done:
            done = far
            stamps += 1
    return stamps


def main():
    s = sys.stdin.readline().strip()
    w = int(sys.stdin.readline())
    print(fewest_stamps(s, w))


main()
