import sys


def main():
    n = int(sys.stdin.read())
    top, bottom = 1, 1
    for i in range(1, n + 1):
        top *= n + i
        bottom *= i
    print(top // bottom // (n + 1) % 1000000007)


main()
