import sys


def main():
    words = sys.stdin.read().split()
    q = int(words[0])
    pairs = []
    for i in range(q):
        name, when = words[1 + 2 * i], words[2 + 2 * i]
        for who, first in pairs:
            if who == name:
                print(first)
                break
        else:
            pairs.append((name, when))
            print(when)
    for who, first in pairs:
        print(who, first)


main()
