import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, P = data[0], data[1]

    def go(i, got, paid):
        if i == n:
            return (paid, -got) if got >= P else (10**12, 1)
        p, c = data[2 + 2 * i], data[3 + 2 * i]
        return min(go(i + 1, got, paid), go(i + 1, got + p, paid + c))

    money, neg = go(0, 0, 0)
    if neg > 0:
        print(-1, -1)
    else:
        print(money, -neg)


main()
