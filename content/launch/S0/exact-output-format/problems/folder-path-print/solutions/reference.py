import sys


def main():
    data = sys.stdin.read().split()
    name = data[0]                                    # viz: read
    path = "D:\\Projects\\" + name + "\\code"         # viz: build
    print(path)                                       # viz: print


main()
