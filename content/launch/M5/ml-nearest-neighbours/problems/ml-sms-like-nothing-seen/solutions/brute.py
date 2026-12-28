import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, d, r = data[at:at + 4]
        at += 4
        old = []
        for _ in range(n):
            old.append((data[at:at + d], data[at + d]))
            at += d + 1
        for _ in range(m):
            q = data[at:at + d]
            at += d
            inside = []
            for x, importance in old:
                if sum((a - b) * (a - b) for a, b in zip(x, q)) <= r * r:
                    inside.append(importance)
            if inside:
                print("%d %.6f" % (len(inside), sum(inside) / len(inside)))
            else:
                print("0 -1.000000")


main()
