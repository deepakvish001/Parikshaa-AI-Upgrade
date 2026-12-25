import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    slips = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
    kept = []
    for i in range(n):
        a, b = slips[i]
        useless = False
        for j in range(n):
            c, d = slips[j]
            if c <= a and b <= d and ((c, d) != (a, b) or j < i):
                useless = True
                break
        if not useless:
            kept.append(slips[i])
    kept.sort()
    print(len(kept))
    for a, b in kept:
        print(a, b)


main()
