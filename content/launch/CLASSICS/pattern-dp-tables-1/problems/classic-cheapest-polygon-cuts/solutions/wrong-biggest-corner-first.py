import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    w = data[1:]
    total = 0
    while len(w) > 2:
        i = w.index(max(w))
        total += w[i - 1] * w[i] * w[(i + 1) % len(w)]
        del w[i]
    print(total)


main()
