import sys


def main():
    n = int(sys.stdin.read().split()[0])
    for i in range(1, n + 1):
        other = n - i                         # off by one: the second diagonal starts 1 column too far left
        if i > other:
            last = i
        else:
            last = other
        row = ""
        for j in range(1, last + 1):
            if j == i or j == other:
                row += "*"
            else:
                row += " "
        print(row)


main()
