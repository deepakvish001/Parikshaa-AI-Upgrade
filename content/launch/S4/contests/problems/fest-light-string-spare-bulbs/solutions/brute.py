import sys


def main():
    s = sys.stdin.read().strip()
    kept = ""
    for i in range(len(s)):
        left = any(s[j] == s[i] for j in range(i))
        right = any(s[j] == s[i] for j in range(i + 1, len(s)))
        if not (left and right):
            kept += s[i]
    print(kept)


main()
