import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]
    length = [0, 0] + data[n + 1:2 * n]
    route = data[-m:]
    far = [0] * (n + 1)
    for i in range(2, n + 1):
        far[i] = far[parent[i]] + length[i]
    total = 0
    for left in range(m):
        common = route[left]
        for right in range(left, m):
            x = route[right]
            common = route[left]
            while x != common:
                if x > common:
                    x = parent[x]
                else:
                    common = parent[common]
            total += far[common]
    print(total)


main()
