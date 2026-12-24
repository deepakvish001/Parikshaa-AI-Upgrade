import sys


def go(price, s):
    if len(s) < 2:
        return 0
    if s[0] == s[-1]:
        return go(price, s[1:-1])
    left = price[ord(s[0]) - 97] + go(price, s[1:])
    right = price[ord(s[-1]) - 97] + go(price, s[:-1])
    return min(left, right)


def main():
    data = sys.stdin.read().split()
    price = [int(x) for x in data[:26]]
    print(go(price, data[26]))


main()
