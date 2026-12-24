import sys


def main():
    data = sys.stdin.read().split()
    price = [int(x) for x in data[:26]]
    s = data[26]
    i, j, total = 0, len(s) - 1, 0
    while i < j:
        left, right = price[ord(s[i]) - 97], price[ord(s[j]) - 97]
        if s[i] == s[j]:
            i, j = i + 1, j - 1
        elif left <= right:
            total, i = total + left, i + 1
        else:
            total, j = total + right, j - 1
    print(total)


main()
