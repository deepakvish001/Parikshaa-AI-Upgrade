import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:n + 2]]
    for j in range(q):
        l, r, m = (int(x) for x in data[n + 2 + 3 * j:n + 5 + 3 * j])
        got = 0
        for x in sorted(a[l - 1:r]):
            if x > m:
                break
            m += x
            got += 1
        print(m, got)


main()
