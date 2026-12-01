import sys


def main():
    data = sys.stdin.read().split()     # split() skips every space, newline and blank line
    a = int(data[0])                    # viz: read-a
    b = int(data[1])                    # viz: read-b
    c = int(data[2])                    # viz: read-c
    d = int(data[3])                    # viz: read-d
    print(a, b, c, d)                   # viz: print


main()
