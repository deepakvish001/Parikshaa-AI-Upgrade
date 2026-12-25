import sys


def count_originals(s):
    # Return the number of different originals that could have become s.
    n = len(s)
    total = 0
    for length in range(1, n // 2 + 1):
        anchor = 0
        last = n - length
        while anchor < last:
            other = anchor + length
            if s[anchor] != s[other]:  # viz: anchor
                anchor += length
                continue
            limit = last - anchor
            right, step = 1, 1
            while right + step <= limit and s[anchor + right:anchor + right + step] == s[other + right:other + right + step]:
                right += step
                step *= 2
            while step > 1:
                step //= 2
                if right + step <= limit and s[anchor + right:anchor + right + step] == s[other + right:other + right + step]:
                    right += step
            limit = min(anchor, length)
            low, step = 0, 1
            while low + step <= limit and s[anchor - low - step:anchor - low] == s[other - low - step:other - low]:
                low += step
                step *= 2
            while step > 1:
                step //= 2
                if low + step <= limit and s[anchor - low - step:anchor - low] == s[other - low - step:other - low]:
                    low += step
            if low + right >= length:
                total += low + right - length + 1  # viz: found
            anchor = ((anchor + right) // length + 1) * length
    return total


def main():
    s = sys.stdin.read().split()[0]
    print(count_originals(s))


main()
