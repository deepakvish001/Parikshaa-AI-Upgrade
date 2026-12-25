import sys


def main():
    a, b = sys.stdin.read().split()
    found = False
    for i in range(len(a)):
        if a[i:] + a[:i] == b:
            found = True
    print("YES" if found else "NO")


main()
