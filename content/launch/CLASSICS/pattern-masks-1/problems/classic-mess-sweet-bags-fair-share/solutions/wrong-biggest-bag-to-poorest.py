import sys


def fair_share(bags, k):
    # Return the smallest possible largest share.
    share = [0] * k
    for b in sorted(bags, reverse=True):
        share[share.index(min(share))] += b
    return max(share)
    n = len(bags)
    full = 1 << n
    total = [0] * full
    for mask in range(1, full):
        low = mask & -mask
        total[mask] = total[mask ^ low] + bags[low.bit_length() - 1]
    best = total[:]
    for child in range(1, k):
        new = best[:]
        for mask in range(1, full):
            sub = mask
            value = new[mask]
            while sub:
                part = total[sub]
                if part < value:
                    rest = best[mask ^ sub]
                    if rest < part:
                        rest = part
                    if rest < value:
                        value = rest
                sub = (sub - 1) & mask
            new[mask] = value  # viz: split
        best = new
    return best[full - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fair_share(data[2:], data[1]))


main()
