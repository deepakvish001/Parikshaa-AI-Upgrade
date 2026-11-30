import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                          # viz: read-n
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            letter = chr(ord("A") + j - 1)
            print(letter, end="")
        print()                               # viz: row


main()
