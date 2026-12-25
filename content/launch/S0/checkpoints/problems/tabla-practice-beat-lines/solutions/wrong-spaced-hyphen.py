import sys


def main():
    data = sys.stdin.read().split()
    a = data[0]    # the first beat is already read
    b = data[1]    # the second beat is already read
    print(f"{a} {b} {a}")  # viz: s1
    print(f"{a} - {b}")  # viz: s2


main()
