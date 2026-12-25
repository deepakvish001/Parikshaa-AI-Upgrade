import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)
    for p in range(1, n):
        if n % p == 0 and s[:p] * (n // p) == s:
            print(s[:p])
            return
    print("NONE")


main()
