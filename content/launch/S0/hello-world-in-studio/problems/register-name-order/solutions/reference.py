import sys


def main():
    data = sys.stdin.read().split()
    first, surname = data[0], data[1]       # viz: read
    register = surname + ", " + first       # viz: register
    full = first + " " + surname            # viz: full
    print(register)                         # viz: print-register
    print(full)                             # viz: print-full


main()
