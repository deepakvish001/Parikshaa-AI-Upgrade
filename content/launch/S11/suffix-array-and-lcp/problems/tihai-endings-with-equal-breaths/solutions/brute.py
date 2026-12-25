import sys


def main():
    data = sys.stdin.read().split()
    g, s = int(data[0]), data[1]
    n = len(s)
    total = 0
    for size in range(1, n + 1):
        d = size + g
        for i in range(n - 2 * d - size + 1):
            if s[i:i + size] == s[i + d:i + d + size] == s[i + 2 * d:i + 2 * d + size]:
                total += 1
    print(total)


main()
