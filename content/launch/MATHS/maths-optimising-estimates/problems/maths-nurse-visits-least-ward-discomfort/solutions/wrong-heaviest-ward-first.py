import sys


def least_discomfort(B, a, d):
    wards = list(zip(a, d))
    left, out = B, 0
    for w, p in sorted(wards, reverse=True):
        v = min(left, p)
        left -= v
        out += w * (p - v) ** 2
    return out
    low, high = 1, max(w * (2 * p - 1) for w, p in wards) + 1
    while low < high:
        g = (low + high) // 2
        used = 0
        for w, p in wards:
            keep = (g + w - 1) // w // 2
            if keep < p:
                used += p - keep
        if used <= B:  # viz: try
            high = g
        else:
            low = g + 1
    used = total = 0
    for w, p in wards:
        keep = min(p, (low + w - 1) // w // 2)
        used += p - keep
        total += w * keep * keep
    return total - (B - used) * (low - 1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, B = data[0], data[1]
    print(least_discomfort(B, data[2:2 + n], data[2 + n:]))


main()
