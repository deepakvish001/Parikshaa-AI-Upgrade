import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, q, a, b, n = data[:5]
    wanted = set(data[5:])
    last = max(wanted)
    found = {}
    x = y = k = 0
    while k < last:
        for _ in range(a):
            if x < p:
                x += 1
                k += 1
                if k in wanted:
                    found[k] = ("A", x)
                if k >= last:
                    break
        for _ in range(b):
            if y < q and k < last:
                y += 1
                k += 1
                if k in wanted:
                    found[k] = ("B", y)
    for k in data[5:]:
        print(*found[k])


main()
