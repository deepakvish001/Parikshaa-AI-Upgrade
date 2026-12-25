import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    lit = [set() for _ in range(n + 1)]
    for i in range(m):
        a, b = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        for t in range(a, b + 1):
            lit[t].add(i)
    total = 0
    for l in range(1, n + 1):
        odd = set()
        for r in range(l, n + 1):
            odd ^= lit[r]
            if not odd:
                total += 1
    print(total)


main()
