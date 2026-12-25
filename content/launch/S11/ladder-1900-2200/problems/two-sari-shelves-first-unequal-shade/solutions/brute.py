import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    shade = data[2:n + 2]
    for i in range(q):
        l1, r1, l2, r2 = data[n + 2 + 4 * i: n + 6 + 4 * i]
        count = {}
        for s in shade[l1 - 1:r1]:
            count[s] = count.get(s, 0) + 1
        for s in shade[l2 - 1:r2]:
            count[s] = count.get(s, 0) - 1
        for s in sorted(count):
            if count[s]:
                print(s, count[s])
                break
        else:
            print(0, 0)


main()
