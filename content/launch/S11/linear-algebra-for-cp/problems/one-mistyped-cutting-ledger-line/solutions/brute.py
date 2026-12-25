import sys
from itertools import product


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, n, p = data[0], data[1], data[2]
    ledger = [data[3 + i * (n + 1):3 + (i + 1) * (n + 1)] for i in range(m)]
    suspects = set()
    for minutes in product(range(p), repeat=n):
        failed = [i for i, line_ in enumerate(ledger)
                  if sum(a * x for a, x in zip(line_, minutes)) % p != line_[n]]
        if not failed:
            suspects = set(range(m))
            break
        if len(failed) == 1:
            suspects.add(failed[0])
    print(len(suspects), *[i + 1 for i in sorted(suspects)])


main()
