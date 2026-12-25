import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    for j in range(q):
        n, m, k = map(int, data[1 + 3 * j:4 + 3 * j])
        total = 0
        for code in range(m ** n):
            c = []
            for _ in range(n):
                c.append(code % m)
                code //= m
            pairs = sum(1 for i in range(n) if c[i] == c[(i + 1) % n])
            if pairs == k and not any(c[i] == c[(i + 1) % n] == c[(i + 2) % n] for i in range(n)):
                total += 1
        print(total % 1000000007)


main()
