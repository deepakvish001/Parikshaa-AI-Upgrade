import sys


def main():
    data = sys.stdin.read().split()
    w = [int(x) for x in data[1:]]
    print(sum(w[ord(c) - 97] for c in set(data[0])))


main()
