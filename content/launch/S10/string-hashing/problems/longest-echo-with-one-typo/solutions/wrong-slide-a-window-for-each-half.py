import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), data[1]
    for half in range(n // 2, 0, -1):
        wrong = sum(s[k] != s[k + half] for k in range(half))
        for i in range(n - 2 * half + 1):
            if wrong <= 1:
                print(half, i + 1)
                return
            if i < n - 2 * half:
                wrong += (s[i + half] != s[i + 2 * half]) - (s[i] != s[i + half])
    print(0, 0)


main()
