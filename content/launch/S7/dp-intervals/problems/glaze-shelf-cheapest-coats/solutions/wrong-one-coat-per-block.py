import sys


def main():
    data = sys.stdin.read().split()
    s = data[0]
    w = [int(x) for x in data[1:]]
    print(sum(w[ord(c) - 97] for i, c in enumerate(s) if i == 0 or s[i - 1] != c))


main()
