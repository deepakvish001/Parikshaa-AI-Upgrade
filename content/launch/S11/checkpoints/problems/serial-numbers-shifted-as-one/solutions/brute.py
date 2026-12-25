import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n = data[0], data[1]
    p = sorted(data[2:2 + m])
    t = data[2 + m:]
    total, first = 0, 0
    for s in range(n - m + 1):
        block = sorted(t[s:s + m])
        if len({b - a for a, b in zip(p, block)}) == 1:
            total += 1
            if first == 0:
                first = s + 1
    print(total, first)


main()
