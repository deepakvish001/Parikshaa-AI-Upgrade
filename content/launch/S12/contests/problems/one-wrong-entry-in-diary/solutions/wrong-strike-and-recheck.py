import sys


def main():
    data = sys.stdin.read().split()
    m, n = int(data[0]), int(data[1])
    d = data[2:2 + m]
    r = data[2 + m:]
    total = 0
    for i in range(m):
        rest = d[:i] + d[i + 1:]
        k = 0
        for c in r:
            if k < len(rest) and rest[k] == c:
                k += 1
        if k == len(rest):
            total += 1
    print(total)


main()
