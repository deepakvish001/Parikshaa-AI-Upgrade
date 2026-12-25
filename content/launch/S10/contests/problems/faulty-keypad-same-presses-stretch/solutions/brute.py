import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    s = data[2]
    d = [int(c) for c in s]
    out = []
    for i in range(q):
        a, b = int(data[3 + 2 * i]) - 1, int(data[4 + 2 * i]) - 1
        k = (d[b] - d[a]) % 10
        size = 0
        while a + size < n and b + size < n and (d[a + size] + k) % 10 == d[b + size]:
            size += 1
        out.append(size)
    print("\n".join(map(str, out)))


main()
