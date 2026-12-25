import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    total = 0
    for start in range(m):
        group = list(range(n + 1))
        value = [0] * (n + 1)
        for i in range(start, m):
            a, b, d = data[2 + 3 * i: 5 + 3 * i]
            if group[a] == group[b]:
                if value[a] - value[b] != d:
                    break
            else:
                old = group[b]
                shift = value[a] - d - value[b]
                for w in range(1, n + 1):
                    if group[w] == old:
                        group[w] = group[a]
                        value[w] += shift
            total += 1
    print(total)


main()
