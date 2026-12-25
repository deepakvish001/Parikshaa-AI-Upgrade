import sys


def main():
    data = sys.stdin.read().split()
    s, k = data[0], int(data[1])
    total = 0
    for first in range(len(s)):
        value = 0
        for ch in s[first:]:
            value = (value * 10 + int(ch)) % k
            if value == 0:
                total += 1
    print(total)


main()
