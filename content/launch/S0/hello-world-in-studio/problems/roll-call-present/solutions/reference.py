import sys


def main():
    data = sys.stdin.read().split()
    r = int(data[0])                        # viz: read
    line = "Roll " + str(r) + ": Present"   # viz: build
    print(line)                             # viz: print


main()
