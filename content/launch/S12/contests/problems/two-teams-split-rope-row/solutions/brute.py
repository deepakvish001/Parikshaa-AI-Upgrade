import sys


def joined(n, ropes):
    root = list(range(n + 1))

    def find(a):
        while root[a] != a:
            root[a] = root[root[a]]
            a = root[a]
        return a

    groups = n
    for u, v in ropes:
        a, b = find(u), find(v)
        if a != b:
            root[a] = b
            groups -= 1
    return groups == 1


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    ropes = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    count = 0
    for left in range(m):
        for right in range(left, m):
            if joined(n, ropes[left:right + 1]) and joined(n, ropes[:left] + ropes[right + 1:]):
                count += 1
    print(count)


main()
