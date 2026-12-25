import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    h, w, k = data[:3]
    wish = data[3:3 + h + w]
    rest = data[3 + h + w:]
    cells = [(rest[2 * i] - 1, h + rest[2 * i + 1] - 1) for i in range(k)]
    out = []
    for count in range(1, k + 1):
        parent = list(range(h + w))
        odd = wish[:]
        power = 1
        for x, y in cells[:count]:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            while parent[y] != y:
                parent[y] = parent[parent[y]]
                y = parent[y]
            if x == y:
                power = power * 2 % 1000000007
            else:
                parent[y] = x
                odd[x] ^= odd[y]
                odd[y] = 0
        out.append(0 if any(odd) else power)
    print(*out)


main()
