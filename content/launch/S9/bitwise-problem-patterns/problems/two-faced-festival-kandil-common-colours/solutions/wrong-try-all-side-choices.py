import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    f = [int(x) for x in data[1:n + 1]]
    b = [int(x) for x in data[n + 1:]]
    best = (-1, 0)
    for mask in range(1 << n):
        glow, turns = -1, 0
        for i in range(n):
            if (mask >> i) & 1:
                glow &= b[i]
                turns += 1
            else:
                glow &= f[i]
        if (glow, -turns) > best:
            best = (glow, -turns)
    print(best[0], -best[1])


main()
