import sys


def main():
    data = sys.stdin.read().split()
    name = data[0]                          # viz: read
    line = "Good morning, " + name          # viz: build
    print(line)                             # viz: first
    print("Your class starts at 9")         # viz: second


main()
