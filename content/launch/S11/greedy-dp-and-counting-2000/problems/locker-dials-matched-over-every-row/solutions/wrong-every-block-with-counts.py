import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:]
    total = 0
    for l in range(n):
        count = [0] * 31
        for r in range(l, n):
            count[a[r]] += 1
            length = r - l + 1
            seen = 0
            for m in range(31):
                seen += count[m]
                if 2 * seen >= length:
                    break
            total += sum(c * abs(v - m) for v, c in enumerate(count) if c)
    print(total % 1000000007)


main()
