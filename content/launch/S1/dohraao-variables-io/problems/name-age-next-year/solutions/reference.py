import sys


def main():
    name = sys.stdin.readline().rstrip("\r\n")          # viz: name
    age = int(sys.stdin.readline())                     # viz: age
    next_age = age + 1                                  # viz: next
    print(name + " will be " + str(next_age) + " next year.")   # viz: print


main()
