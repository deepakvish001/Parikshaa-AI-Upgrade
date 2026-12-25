import sys


def main():
    s = sys.stdin.read().strip()
    total = 0
    for a in range(len(s)):
        for b in range(a + 1, len(s)):
            left, right = a, b
            while left < right and s[left] == s[right]:
                left += 1
                right -= 1
            if left >= right:
                total += 1
    print(total)


main()
