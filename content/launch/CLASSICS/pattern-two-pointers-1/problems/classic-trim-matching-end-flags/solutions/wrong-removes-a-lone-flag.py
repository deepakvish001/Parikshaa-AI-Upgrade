import sys


def shortest_row(s):
    i, j = 0, len(s) - 1
    while i <= j and s[i] == s[j]:
        c = s[i]
        while i <= j and s[i] == c:
            i += 1  # viz: left
        while j >= i and s[j] == c:
            j -= 1  # viz: right
    return j - i + 1


def main():
    print(shortest_row(sys.stdin.readline().strip()))


main()
