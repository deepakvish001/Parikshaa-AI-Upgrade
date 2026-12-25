import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[1])
    used = set()
    first, wasted = -1, 0
    for i in range(1, m + 1):
        a, b = data[2 * i], data[2 * i + 1]
        if a in used and b in used:
            wasted += 1
            if first == -1:
                first = i
        used.add(a)
        used.add(b)
    print(first, wasted)


main()
