import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, k = data[:3]
    tunnels = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(1, m + 1)]
    total = 0
    for l in range(1, m + 1):
        label = list(range(n + 1))
        groups = n

        def join(a, b):
            while label[a] != a:
                label[a] = label[label[a]]
                a = label[a]
            while label[b] != b:
                label[b] = label[label[b]]
                b = label[b]
            label[a] = b
            return a != b

        for a, b in tunnels[:l - 1]:
            groups -= join(a, b)
        r = m
        while groups > k and r >= l:
            groups -= join(*tunnels[r - 1])
            r -= 1
        total += r - l + 1
    print(total)


main()
