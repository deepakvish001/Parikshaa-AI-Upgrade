import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = data[1:]
    best = n
    for mask in range(1 << n):
        ok = True
        for i in range(n):
            j = (i + 1) % n
            if i != j and c[i] == c[j] and not (mask >> i & 1) and not (mask >> j & 1):
                ok = False
                break
        if ok:
            best = min(best, bin(mask).count("1"))
    print(best)


main()
