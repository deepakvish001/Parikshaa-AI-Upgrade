import sys


def fair_shifts(n, d, a):
    # a[0..n-1] are the orders. Return (number_of_special_shifts, longest_length).
    count = [{0: 1}, {}]
    first = [{0: 0}, {}]
    total, found, longest = 0, 0, 0
    for r in range(1, n + 1):
        total += a[r - 1] if r % 2 == 1 else -a[r - 1]
        for parity, need in [(p, v) for p in (0, 1) for v in {total - d, total + d}]:
            if need in count[parity]:
                found += count[parity][need]
                longest = max(longest, r - first[parity][need])
        side = r % 2
        count[side][total] = count[side].get(total, 0) + 1
        if total not in first[side]:  # viz: store
            first[side][total] = r
    return found, longest


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    print(*fair_shifts(n, d, a))


main()
