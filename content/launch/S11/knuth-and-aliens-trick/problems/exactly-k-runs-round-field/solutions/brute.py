import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    best = None
    for mask in range((1 << n) - 1):
        total, runs = 0, 0
        for i in range(n):
            if mask >> i & 1:
                total += a[i]
                if not mask >> ((i - 1) % n) & 1:
                    runs += 1
        if runs == k and (best is None or total > best):
            best = total
    print(best)


main()
