import sys


def count_pairs(n, m, d, bill):
    # bill is in the order made. Count close pairs (gap at most d) with a sum divisible by m.
    seen = [0] * m
    pairs = 0
    for j in range(n):
        if j > d:
            seen[bill[j - d - 1] % m] -= 1  # viz: forget
        r = bill[j] % m
        pairs += seen[(m - r) % m]  # viz: match
        seen[r] += 1
    return pairs


def main():
    data = sys.stdin.read().split()
    n, m, d = int(data[0]), int(data[1]), int(data[2])
    print(count_pairs(n, m, d, [int(x) for x in data[3:]]))


main()
