import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)
    found = set()
    for length in range(1, n // 2 + 1):
        for i in range(n - 2 * length + 1):
            if s[i:i + length] == s[i + length:i + 2 * length]:
                found.add(s[:i] + s[i + length:])
    print(len(found))


main()
