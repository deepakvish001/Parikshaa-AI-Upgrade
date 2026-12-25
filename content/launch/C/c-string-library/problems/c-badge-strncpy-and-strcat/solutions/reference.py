import sys


def main():
    words = sys.stdin.read().split()
    for i in range(int(words[0])):
        w, name, dept = words[1 + 3 * i:4 + 3 * i]
        print("[" + (name + "-" + dept)[:int(w)] + "]")


main()
