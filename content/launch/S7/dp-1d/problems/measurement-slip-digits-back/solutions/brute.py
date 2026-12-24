import sys


def main():
    sys.setrecursionlimit(300000)
    data = sys.stdin.read().split()
    lo, hi, s = int(data[0]), int(data[1]), data[2]

    def go(start):
        if start == len(s):
            return 1
        if s[start] == "0":
            return 0
        total = 0
        for end in range(start + 1, len(s) + 1):
            if lo <= int(s[start:end]) <= hi:
                total += go(end)
            if int(s[start:end]) > hi:
                break
        return total

    print(go(0) % 1000000007)


main()
