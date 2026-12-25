import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    n = len(s)
    q = int(data[1])
    for k in range(q):
        l, r = int(data[2 + 2 * k]), int(data[3 + 2 * k])
        x = s[l - 1:r]
        m = len(x)
        places = [p for p in range(n - m + 1) if s[p:p + m] == x]
        left = 0
        while all(p - left - 1 >= 0 for p in places) and len({s[p - left - 1] for p in places}) == 1:
            left += 1
        right = 0
        while all(p + m + right < n for p in places) and len({s[p + m + right] for p in places}) == 1:
            right += 1
        print(left, right)


main()
