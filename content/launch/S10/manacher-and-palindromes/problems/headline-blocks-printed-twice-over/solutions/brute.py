import sys


def main():
    s = sys.stdin.readline().strip()
    n = len(s)
    total = 0
    for a in range(n):
        for size in range(1, (n - a) // 2 + 1):
            part = s[a : a + size]
            if part == s[a + size : a + 2 * size] and part == part[::-1]:
                total += 1
    print(total)


main()
