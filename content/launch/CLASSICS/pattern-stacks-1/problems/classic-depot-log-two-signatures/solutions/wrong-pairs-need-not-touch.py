import sys


def main():
    need = added = 0
    for mark in sys.stdin.read().strip():
        if mark == "(":
            need += 2
        else:
            need -= 1
            if need < 0:
                added += 1
                need = 1
    print(added + need)


main()
