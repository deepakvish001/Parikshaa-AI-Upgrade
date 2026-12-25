import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    marks = data[1] if n > 1 else ""
    p = list(range(1, n + 1))
    changed = True
    while changed:
        changed = False
        for i in range(n - 1):
            if marks[i] == "F" and p[i] < p[i + 1]:
                p[i], p[i + 1] = p[i + 1], p[i]
                changed = True
    print(*p)


main()
