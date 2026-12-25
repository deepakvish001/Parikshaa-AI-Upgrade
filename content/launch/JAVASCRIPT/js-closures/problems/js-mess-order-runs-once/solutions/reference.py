import sys


def main():
    words = iter(map(int, sys.stdin.read().split()))
    n, q = next(words), next(words)
    charge = [next(words) for _ in range(n)]
    bills = {}
    lines = []
    for _ in range(q):
        i, plates, price = next(words), next(words), next(words)
        if i not in bills:
            bills[i] = plates * price - charge[i - 1]
        lines.append("%d %d" % (bills[i], len(bills)))
    print("\n".join(lines))


main()
