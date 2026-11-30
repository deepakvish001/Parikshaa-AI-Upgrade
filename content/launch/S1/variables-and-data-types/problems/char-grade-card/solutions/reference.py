import sys


def main():
    data = sys.stdin.read().split()
    name, grade = data[0], data[1]              # viz: read
    line = name + " got grade " + grade         # viz: build
    print(line)                                 # viz: print


main()
