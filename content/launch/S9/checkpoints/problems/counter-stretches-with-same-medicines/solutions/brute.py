import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = data[1:n + 1]
    b = data[n + 1:2 * n + 1]
    total = 0
    for l in range(n):
        diff = {}
        for r in range(l, n):
            diff[a[r]] = diff.get(a[r], 0) - 1
            diff[b[r]] = diff.get(b[r], 0) + 1
            if all(v == 0 for v in diff.values()):
                total += 1
    print(total)


main()
