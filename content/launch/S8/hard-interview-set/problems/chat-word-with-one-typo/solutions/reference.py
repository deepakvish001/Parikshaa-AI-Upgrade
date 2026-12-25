import sys


def z_array(s):
    z = [0] * len(s)
    left = right = 0
    for i in range(1, len(s)):
        length = min(right - i, z[i - left]) if i < right else 0
        while i + length < len(s) and s[length] == s[i + length]:
            length += 1
        z[i] = length
        if i + length > right:
            left, right = i, i + length
    return z


def near_matches(text, word):
    n, m = len(text), len(word)
    ahead = z_array(word + "#" + text)
    behind = z_array(word[::-1] + "#" + text[::-1])
    found, first = 0, -1
    for i in range(n - m + 1):
        front = ahead[m + 1 + i]
        back = behind[m + 1 + n - m - i]
        fits = front + back >= m - 1
        found += fits  # viz: at
        if fits and first < 0:
            first = i + 1
    return found, first


def main():
    text, word = sys.stdin.read().split()
    print(*near_matches(text, word))


main()
