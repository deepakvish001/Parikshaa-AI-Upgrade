import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + 2 * n]]
    good = []
    for r in range(n):
        x = (b[0] - a[r]) % m
        ok = True
        for i in range(n):
            if (a[(i + r) % n] + x) % m != b[i]:
                ok = False
                break
        if ok:
            good.append(x)
    print(len(good), min(good) if good else -1)


main()
