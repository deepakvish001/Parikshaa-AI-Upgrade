import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:n + 2]]
    allowed = []
    for mask in range(1 << n):
        if all(not (mask >> i & 1 and mask >> (i + 1) % n & 1 and mask >> (i + 2) % n & 1) for i in range(n)):
            allowed.append([i for i in range(n) if mask >> i & 1])
    for j in range(q):
        p, w = int(data[n + 2 + 2 * j]), int(data[n + 3 + 2 * j])
        a[p - 1] = w
        print(max(sum(a[i] for i in chosen) for chosen in allowed))


main()
