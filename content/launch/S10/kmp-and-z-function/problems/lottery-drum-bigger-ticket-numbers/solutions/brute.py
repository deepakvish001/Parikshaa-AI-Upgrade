import sys


def main():
    data = sys.stdin.read().split()
    s = data[1]
    seen = set()
    for i in range(len(s)):
        seen.add(s[i:] + s[:i])
    print(sum(1 for w in seen if w > s))


main()
