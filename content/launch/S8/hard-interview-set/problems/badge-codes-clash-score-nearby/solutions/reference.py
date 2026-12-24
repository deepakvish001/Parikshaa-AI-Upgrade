import sys


BITS = 17


def strong_pairs(code, d, k):
    have = [[0] * (1 << (BITS - b)) for b in range(BITS)]
    total = 0
    for j, x in enumerate(code):
        if j > d:
            old = code[j - d - 1]
            for b in range(BITS):
                have[b][old >> b] -= 1
        got = 0
        for b in range(BITS - 1, -1, -1):
            if not (k >> b) & 1:
                got += have[b][(x >> b) ^ (k >> b) ^ 1]
        got += have[0][x ^ k]
        total += got  # viz: player
        for b in range(BITS):
            have[b][x >> b] += 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, k = data[:3]
    print(strong_pairs(data[3:], d, k))


main()
