import sys


def main():
    data = sys.stdin.read().split()
    k, s = int(data[0]), data[1]
    n = len(s)

    def joined(a):
        # are positions a and a + 1 in the same block
        x, y = s[a], s[a + 1]
        if x.isdigit() and y.isdigit():
            return True
        if x.isdigit() and y in "-." and a + 2 < n and s[a + 2].isdigit():
            return True
        return x in "-." and y.isdigit() and a > 0 and s[a - 1].isdigit()

    out = []
    for i in range(n):
        ch = s[i]
        if ch.isdigit():
            left = i
            while left > 0 and joined(left - 1):
                left -= 1
            right = i
            while right + 1 < n and joined(right):
                right += 1
            total = sum(c.isdigit() for c in s[left:right + 1])
            after = sum(c.isdigit() for c in s[i + 1:right + 1])
            if total >= k and after >= 2:
                ch = "*"
        out.append(ch)
    print("".join(out))


main()
