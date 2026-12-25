import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, a = data[0], data[1], data[2:]
    best = n
    for mask in range(1 << n):
        last = [0] * k
        kept = 0
        fine = True
        for i in range(n):
            if mask >> i & 1:
                if a[i] < last[i % k]:
                    fine = False
                    break
                last[i % k] = a[i]
                kept += 1
        if fine and n - kept < best:
            best = n - kept
    print(best)


main()
