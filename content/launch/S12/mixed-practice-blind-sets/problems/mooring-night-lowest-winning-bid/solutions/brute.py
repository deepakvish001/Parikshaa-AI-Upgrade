import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    d = [int(x) for x in data[1:n + 1]]
    v = [int(x) for x in data[n + 1:]]
    good = []
    for mask in range(1 << n):
        nights = sorted(d[i] for i in range(n) if mask >> i & 1)
        if all(deadline >= place + 1 for place, deadline in enumerate(nights)):
            good.append((mask, sum(v[i] for i in range(n) if mask >> i & 1)))
    result = []
    for i in range(n):
        without = max(total for mask, total in good if not mask >> i & 1)
        forced = max(total - v[i] for mask, total in good if mask >> i & 1)
        result.append(without - forced)
    print(*result)


main()
