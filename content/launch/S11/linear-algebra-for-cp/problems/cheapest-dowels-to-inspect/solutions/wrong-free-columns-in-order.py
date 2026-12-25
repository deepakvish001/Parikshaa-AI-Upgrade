import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    cost = [int(x) for x in data[2:2 + n]]
    basis = {}
    for s in data[2 + n:2 + n + m]:
        v = int(s[::-1], 2)
        while v:
            low = v & -v
            if low not in basis:
                basis[low] = v
                break
            v ^= basis[low]
    free = [i for i in range(n) if (1 << i) not in basis]
    print(len(free), sum(cost[i] for i in free))


main()
