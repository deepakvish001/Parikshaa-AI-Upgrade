import sys


def card_to_remove(s):
    def mirror(a, b):
        while a < b:
            if s[a] != s[b]:
                return False
            a += 1
            b -= 1
        return True

    i, j = 0, len(s) - 1
    while i < j and s[i] == s[j]:
        i, j = i + 1, j - 1  # viz: match
    if i >= j:
        return 0
    if mirror(i + 1, j):
        return i + 1
    if mirror(i, j - 1):
        return j + 1
    return -1


def main():
    print(card_to_remove(sys.stdin.readline().strip()))


main()
