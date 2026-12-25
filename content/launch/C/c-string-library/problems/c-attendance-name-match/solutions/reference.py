import sys


def main():
    words = sys.stdin.read().split()
    n = int(words[0])
    register = words[2:2 + n]
    for name in words[2 + n:]:
        low = len([x for x in register if x < name])
        eq = register.count(name)
        print(low, eq, n - low - eq)


main()
