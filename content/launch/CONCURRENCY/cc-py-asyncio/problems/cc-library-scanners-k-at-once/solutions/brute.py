import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    free = [0] * k
    starts = []
    codes = []
    for i in range(n):
        d, j, c = data[2 + 3 * i: 5 + 3 * i]
        s = free.index(min(free))
        starts.append(free[s])
        free[s] += d
        codes.append(-1 if j else c)
    print("peak", min(n, k))
    print(" ".join(["start"] + [str(x) for x in starts]))
    print(" ".join(["codes"] + [str(x) for x in codes]))


main()
