import sys


def main():
    name = sys.stdin.read().split()[0]     # viz: read
    print("Dear " + name + ",")            # viz: greet
    print()
    print("Your result is ready.")         # viz: body
    print()
    print("Principal")                     # viz: sign


main()
