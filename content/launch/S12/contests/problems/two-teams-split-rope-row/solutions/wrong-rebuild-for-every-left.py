import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    ropes = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]

    def joined(a_end, b_start):
        root = list(range(n + 1))
        groups = n
        for part in (ropes[:a_end], ropes[b_start:]):
            for a, b in part:
                while root[a] != a:
                    root[a] = root[root[a]]
                    a = root[a]
                while root[b] != b:
                    root[b] = root[root[b]]
                    b = root[b]
                if a != b:
                    root[a] = b
                    groups -= 1
        return groups == 1

    total = 0
    for left in range(m):
        lo, hi = left, m
        while lo < hi:
            mid = (lo + hi) // 2
            root = list(range(n + 1))
            groups = n
            for a, b in ropes[left:mid + 1]:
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
                hi = mid
            else:
                lo = mid + 1
        low = lo
        lo, hi = left - 1, m - 1
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if joined(left, mid + 1):
                lo = mid
            else:
                hi = mid - 1
        total += max(0, lo - low + 1)
    print(total)


main()
