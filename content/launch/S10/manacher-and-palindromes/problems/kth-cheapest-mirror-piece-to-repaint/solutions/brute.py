import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    price = [int(x) for x in data[1:27]]
    k = int(data[27])
    found = []
    for left in range(len(s)):
        for right in range(left + 1, len(s) + 1):
            part = s[left:right]
            if part == part[::-1]:
                found.append(sum(price[ord(ch) - 97] for ch in part))
    found.sort()
    print(found[k - 1] if k <= len(found) else -1)


main()
