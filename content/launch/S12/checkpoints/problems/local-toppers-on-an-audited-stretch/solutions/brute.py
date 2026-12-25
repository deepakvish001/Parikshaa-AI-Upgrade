import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q, d = data[:3]
    votes = data[3:3 + n]
    for i in range(q):
        l, r = data[3 + n + 2 * i], data[4 + n + 2 * i]
        count = 0
        for x in range(l - 1, r):
            near = range(max(l - 1, x - d), min(r, x + d + 1))
            if all(votes[y] < votes[x] for y in near if y != x):
                count += 1
        print(count)


main()
