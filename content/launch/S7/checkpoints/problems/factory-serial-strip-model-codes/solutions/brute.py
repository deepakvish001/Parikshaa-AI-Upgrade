import sys


def main():
    data = sys.stdin.read().split()
    top, s = int(data[0]), data[1]
    sys.setrecursionlimit(10000)

    def go(i):
        if i == len(s):
            return 1
        if s[i] == "0":
            return 0
        total = 0
        for size in (1, 2, 3):
            if i + size <= len(s) and int(s[i:i + size]) <= top:
                total += go(i + size)
        return total

    print(go(0) % 1000000007)


main()
