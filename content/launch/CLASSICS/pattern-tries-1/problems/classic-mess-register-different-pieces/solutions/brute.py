import sys


def main():
    s = sys.stdin.read().strip()
    seen = set()
    for left in range(len(s)):
        for right in range(left + 1, len(s) + 1):
            seen.add(s[left:right])
    print(len(seen))


main()
