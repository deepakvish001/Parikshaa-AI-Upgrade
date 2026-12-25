import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rows = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    label = list(range(n))
    changed = True
    while changed:
        changed = False
        for i in range(n):
            for j in range(n):
                if (rows[i][0] == rows[j][0] or rows[i][1] == rows[j][1]) and label[j] < label[i]:
                    label[i] = label[j]
                    changed = True
    names = set(label)
    print(len(names), max(label.count(x) for x in names))


main()
