import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    label = list(range(n + 1))
    changed = True
    while changed:
        changed = False
        for i in range(m):
            a, b = data[2 + 2 * i], data[3 + 2 * i]
            low = min(label[a], label[b])
            if label[a] != low or label[b] != low:
                label[a] = label[b] = low
                changed = True
    print(len(set(label[1:])))


main()
