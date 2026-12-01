import sys


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    c = int(data[1])                          # viz: read
    for i in range(1, r + 1):
        for j in range(1, c + 1):
            if i == 1 or i == r or j == 1 or j == c:
                print("*", end="")
            else:
                print(" ", end="")
        print()                               # viz: row


main()
