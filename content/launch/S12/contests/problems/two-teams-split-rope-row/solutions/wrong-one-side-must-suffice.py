import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    ropes = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]

    def need(order):
        root = list(range(n + 1))
        groups = n
        for count, i in enumerate(order, 1):
            a, b = ropes[i]
            while root[a] != a:
                root[a] = root[root[a]]
                a = root[a]
            while root[b] != b:
                root[b] = root[root[b]]
                b = root[b]
            if a != b:
                root[a] = b
                groups -= 1
            if groups == 1:
                return count
        return 0 if n == 1 else m + 1

    before = need(range(m))
    after = need(range(m - 1, -1, -1))
    total = 0
    for left in range(m):
        inside = m + 1
        lo, hi = left, m - 1
        root = list(range(n + 1))
        groups = n
        for right in range(left, min(m, left + 400)):
            a, b = ropes[right]
            while root[a] != a:
                root[a] = root[root[a]]
                a = root[a]
            while root[b] != b:
                root[b] = root[root[b]]
                b = root[b]
            if a != b:
                root[a] = b
                groups -= 1
            if groups == 1 and (left >= before or m - 1 - right >= after):
                total += 1
    print(total)


main()
