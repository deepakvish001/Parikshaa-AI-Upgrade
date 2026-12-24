import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    margin = [int(x) for x in data[2:2 + n]]
    cut = [0] * n
    at = 2 + n
    for _ in range(q):
        l, r, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        for i in range(l - 1, r):
            cut[i] += d
    lost = [i + 1 for i in range(n) if cut[i] > margin[i]]
    print(len(lost), lost[0] if lost else 0)


main()
