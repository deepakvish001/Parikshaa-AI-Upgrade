import sys


def main():
    data = sys.stdin.read().split()
    name = data[0]                      # viz: read
    line = "Welcome, " + name + "!"     # viz: build
    print(line)                         # viz: print


main()
