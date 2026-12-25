import sys


def marks_of(register, name):
    return register.setdefault(name, -1)


def main():
    words = sys.stdin.read().split()
    n, q = int(words[0]), int(words[1])
    register = {words[i]: int(words[i + 1]) for i in range(2, 2 + 2 * n, 2)}
    for name in words[2 + 2 * n:2 + 2 * n + q]:
        print(marks_of(register, name))
    print(len(register))


main()
