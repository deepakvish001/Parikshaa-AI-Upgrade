import sys


def fits_slip(text, pattern):
    m = len(pattern)
    prev = [False] * (m + 1)
    prev[0] = True
    for j in range(2, m + 1):
        prev[j] = pattern[j - 1] == "*" and prev[j - 2]
    for letter in text:
        cur = [False] * (m + 1)
        for j in range(1, m + 1):
            sign = pattern[j - 1]
            if sign == "*":
                before = pattern[j - 2]
                cur[j] = cur[j - 2] or (prev[j] and (before == "." or before == letter))
            else:
                cur[j] = prev[j - 1] and (sign == "." or sign == letter)
        prev = cur  # viz: row
    return prev[m]


def main():
    text, pattern = sys.stdin.read().split()
    print("YES" if fits_slip(text, pattern) else "NO")


main()
