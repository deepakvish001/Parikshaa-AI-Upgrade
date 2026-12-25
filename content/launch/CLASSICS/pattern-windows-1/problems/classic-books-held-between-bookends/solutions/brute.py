import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    s = data[2]
    for i in range(q):
        l = int(data[3 + 2 * i])
        r = int(data[4 + 2 * i])
        held = 0
        waiting = 0
        opened = False
        for p in range(l - 1, r):
            if s[p] == "|":
                held += waiting
                waiting = 0
                opened = True
            elif opened:
                waiting += 1
        print(held)


main()
