import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    t = [int(x) for x in data[1:]]
    kept = 1
    for mask in range(1, 1 << n):
        row = [t[i] for i in range(n) if mask >> i & 1]
        if row == sorted(row):
            kept = max(kept, len(row))
    print(n - kept)


main()
