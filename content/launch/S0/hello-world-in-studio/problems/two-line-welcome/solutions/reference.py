import sys


def main():
    data = sys.stdin.read().split()
    name = data[0]                          # viz: read
    print("Welcome to Parikshaa Studio")    # viz: first
    line = "Happy coding, " + name + "!"    # viz: build
    print(line)                             # viz: second


main()
