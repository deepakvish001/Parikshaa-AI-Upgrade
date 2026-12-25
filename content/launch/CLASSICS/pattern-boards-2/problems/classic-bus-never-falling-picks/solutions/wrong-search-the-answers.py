import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    found = []
    for mask in range(1 << n):
        row = [a[i] for i in range(n) if mask >> i & 1]
        if len(row) >= 2 and row == sorted(row) and row not in found:
            found.append(row)
    if not found:
        print("none")
    for row in found:
        print(*row)


main()
