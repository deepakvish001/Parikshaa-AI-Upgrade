import sys


def main():
    data = sys.stdin.read().split()
    a = int(data[0])                # viz: read
    line = "Age: " + str(a)         # viz: build
    print(line)                     # viz: print


main()
