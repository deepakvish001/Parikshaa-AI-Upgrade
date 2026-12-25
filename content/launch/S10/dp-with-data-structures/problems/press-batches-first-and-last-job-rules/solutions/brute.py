import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    b = [int(x) for x in data[n + 1:2 * n + 1]]
    total = 0
    for mask in range(1 << (n - 1)):
        start, good = 0, True
        for end in range(n):
            if end == n - 1 or mask >> end & 1:
                size = end - start + 1
                if size < a[start] or size > b[end]:
                    good = False
                start = end + 1
        total += good
    print(total % 1000000007)


main()
