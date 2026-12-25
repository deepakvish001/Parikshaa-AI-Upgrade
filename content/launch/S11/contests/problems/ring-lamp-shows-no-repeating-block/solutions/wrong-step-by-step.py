import sys


def main():
    M = 1000000007
    data = sys.stdin.read().split()
    for case in range(int(data[0])):
        n = int(data[case + 1])
        values = {}
        a, b = 2, 1
        for m in range(1, n + 1):
            if n % m == 0:
                values[m] = b
            a, b = b, (a + b) % M
        exact = {}
        for m in sorted(values):
            exact[m] = (values[m] - sum(exact[d] for d in exact if m % d == 0)) % M
        print(exact[n] * pow(n, M - 2, M) % M)


main()
