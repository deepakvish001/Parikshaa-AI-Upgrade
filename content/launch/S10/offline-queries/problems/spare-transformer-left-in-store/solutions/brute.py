import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    items = list(zip(data[2:2 + n], data[2 + n:2 + 2 * n]))
    at = 2 + 2 * n
    for i in range(q):
        day, need = data[at + 2 * i], data[at + 2 * i + 1]
        fit = [c for c, d in items if d > day and c >= need]
        print(min(fit) if fit else -1)


main()
