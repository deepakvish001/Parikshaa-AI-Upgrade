import sys


def main():
    data = sys.stdin.read().split()
    n, E, B = int(data[0]), int(data[1]), int(data[2])
    w = [int(x) for x in data[3:3 + n]]
    v = [int(x) for x in data[3 + n:3 + 2 * n]]
    best = 0
    for mask in range(1 << n):
        pay = effort = over = 0
        ok = True
        for i in range(n + 1):
            if i < n and mask >> i & 1:
                effort += w[i]
                pay += v[i]
            else:
                if effort > B:
                    ok = False
                elif effort > E:
                    over += 1
                effort = 0
        if ok and over <= 1 and pay > best:
            best = pay
    print(best)


main()
