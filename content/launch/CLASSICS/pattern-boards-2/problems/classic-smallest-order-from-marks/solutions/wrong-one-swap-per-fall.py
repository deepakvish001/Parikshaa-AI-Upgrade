import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    marks = data[1] if n > 1 else ""
    p = list(range(1, n + 1))
    for i in range(n - 1):
        if marks[i] == "F":
            p[i], p[i + 1] = p[i + 1], p[i]
    print(*p)


main()
