import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    rate = [int(x) for x in data[2:5]]
    temp = [int(x) for x in data[5:n + 5]]
    fan = [int(x) for x in data[n + 5:2 * n + 5]]
    at = 2 * n + 5
    for _ in range(q):
        kind, l, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        if kind == 3:
            best = temp[l - 1]
            for i in range(l - 1, r):
                if temp[i] > best:
                    best = temp[i]
            print(best)
            continue
        x = int(data[at])
        at += 1
        for i in range(l - 1, r):
            if kind == 1:
                temp[i] += rate[fan[i]] * x
            else:
                fan[i] = x


main()
