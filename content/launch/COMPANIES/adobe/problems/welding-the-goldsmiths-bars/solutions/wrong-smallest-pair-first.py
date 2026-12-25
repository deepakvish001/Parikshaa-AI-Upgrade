import sys


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1 : 1 + int(data[0])]]
    while True:
        pairs = [(max(a[i], a[i + 1]), i) for i in range(len(a) - 1) if abs(a[i] - a[i + 1]) <= 1]
        if not pairs:
            break
        v, i = min(pairs)
        a[i : i + 2] = [v + 1]
    print(len(a))


main()
