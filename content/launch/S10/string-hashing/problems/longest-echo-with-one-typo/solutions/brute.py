import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), data[1]
    for half in range(n // 2, 0, -1):
        for i in range(n - 2 * half + 1):
            wrong = 0
            for k in range(half):
                wrong += s[i + k] != s[i + half + k]
            if wrong <= 1:
                print(half, i + 1)
                return
    print(0, 0)


main()
