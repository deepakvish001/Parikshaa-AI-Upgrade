import sys


def main():
    s = sys.stdin.readline().strip()
    n = len(s)
    total = 0
    for c in range(2 * n - 1):
        a, b = c // 2, (c + 1) // 2
        wrong = 0
        while a >= 0 and b < n:
            if s[a] != s[b]:
                wrong += 1
                if wrong == 2:
                    break
            total += 1
            a -= 1
            b += 1
    print(total)


main()
