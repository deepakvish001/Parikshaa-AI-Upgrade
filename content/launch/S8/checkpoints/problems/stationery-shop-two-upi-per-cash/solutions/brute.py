import sys


def main():
    s = sys.stdin.readline().strip()
    best, start = 0, 0
    for i in range(len(s)):
        cash = upi = 0
        for j in range(i, len(s)):
            if s[j] == "C":
                cash += 1
            else:
                upi += 1
            if upi == 2 * cash and j - i + 1 > best:
                best, start = j - i + 1, i + 1
    print(best, start)


main()
