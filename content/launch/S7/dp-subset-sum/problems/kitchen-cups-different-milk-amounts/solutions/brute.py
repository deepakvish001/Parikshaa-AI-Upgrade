import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    totals = []
    for mask in range(1, 1 << n):
        totals.append(sum(int(data[i + 1]) for i in range(n) if mask >> i & 1))
    print(len(set(totals)))


main()
